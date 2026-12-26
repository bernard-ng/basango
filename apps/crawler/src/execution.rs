//! Application orchestration.
//!
//! Source modules know how to collect; article modules know how to persist and
//! deliver. Execution modules coordinate those capabilities for each command.

mod queue;
mod source_sync;
mod sync;
mod worker;

pub(crate) use queue::{
    AgentResetReport as QueueResetReport, DeliveryJob, DiscoverJob, FetchJob, JobQueue,
    QueueSnapshot, QueuedArticleResult, QueuedRunContext,
};
pub use sync::CrawlReport;
pub(crate) use sync::{crawl_now, forward_pending};
pub(crate) use worker::run_worker;

use std::sync::Arc;

use crate::{
    articles::{Outbox, PublicationBounds, endpoint_url},
    config::CrawlerConfig,
    domain::{CrawlRequest, DateRange, UpdateDirection},
    error::{CrawlError, Result},
    http::HttpClient,
    telemetry::agent_id,
};
use chrono::{DateTime, Utc};

/// Shared, immutable dependencies are placed in `Arc` so queued jobs can own a
/// cheap reference while running concurrently.
#[derive(Clone)]
pub(crate) struct Runtime {
    pub config: Arc<CrawlerConfig>,
    pub http: HttpClient,
    pub agent_id: String,
}

impl Runtime {
    pub fn new(config: CrawlerConfig) -> Result<Self> {
        config.validate()?;
        let agent_id = agent_id()?;
        let http = HttpClient::new(&config.http)?;
        Ok(Self {
            config: Arc::new(config),
            http,
            agent_id,
        })
    }

    pub async fn synchronize_sources(&self) -> Result<()> {
        source_sync::synchronize(self).await
    }

    /// Bound an automatic crawl by the articles already known for the source.
    ///
    /// The ingestion API is the authority. When it is disabled or does not
    /// answer, the bounds of articles fetched locally are used instead, so an
    /// unreachable API never turns an incremental crawl into a full crawl.
    /// When the API is unavailable and nothing was fetched locally, the run
    /// fails rather than crawling the whole source.
    pub async fn resolve_date_range(&self, request: &mut CrawlRequest) -> Result<()> {
        if let Some(range) = request.date_range {
            tracing::info!(
                source = %request.source_id,
                start = %range.start,
                end = %range.end,
                "using requested publication date range"
            );
            return Ok(());
        }

        let (bounds, origin) = match self.remote_publication_bounds(request).await {
            RemoteBounds::Found(bounds) => (bounds, "ingestion API"),
            RemoteBounds::Disabled => (self.local_publication_bounds(request)?, "local outbox"),
            RemoteBounds::Unavailable(reason) => {
                let bounds = self.local_publication_bounds(request)?;
                if bounds.is_empty() {
                    return Err(CrawlError::PublicationBoundsUnavailable {
                        source_id: request.source_id.to_string(),
                        reason,
                    });
                }
                tracing::warn!(
                    source = %request.source_id,
                    %reason,
                    "ingestion API is unavailable; using locally fetched publication bounds"
                );
                (bounds, "local outbox")
            }
        };

        let direction = request.direction.unwrap_or(self.config.runtime.direction);
        match automatic_date_range(direction, &bounds, Utc::now())? {
            Some(range) => {
                tracing::info!(
                    source = %request.source_id,
                    ?direction,
                    origin,
                    start = %range.start,
                    end = %range.end,
                    "using automatic publication date range"
                );
                request.date_range = Some(range);
            }
            None => tracing::info!(
                source = %request.source_id,
                ?direction,
                origin,
                "source has no stored publication bounds; crawling without a date filter"
            ),
        }
        Ok(())
    }

    async fn remote_publication_bounds(&self, request: &CrawlRequest) -> RemoteBounds {
        let Some(base) = &self.config.ingestion.endpoint else {
            return RemoteBounds::Disabled;
        };
        let endpoint = match endpoint_url(base, "ingest/sources/publication-bounds") {
            Ok(endpoint) => endpoint,
            Err(error) => return RemoteBounds::Unavailable(error.to_string()),
        };
        let headers = [("Authorization", self.config.ingestion.token.as_str())];
        let payload = publication_bounds_payload(request);
        let response = match self.http.post_json(&endpoint, &headers, &payload).await {
            Ok(response) if response.is_success() => response,
            Ok(response) => {
                return RemoteBounds::Unavailable(format!(
                    "HTTP {}: {}",
                    response.status,
                    response.body_lossy()
                ));
            }
            Err(error) => return RemoteBounds::Unavailable(error.to_string()),
        };
        match response.json() {
            Ok(bounds) => RemoteBounds::Found(bounds),
            Err(error) => RemoteBounds::Unavailable(format!("invalid publication bounds: {error}")),
        }
    }

    fn local_publication_bounds(&self, request: &CrawlRequest) -> Result<PublicationBounds> {
        let path = self.config.sqlite_path();
        if !Outbox::exists(&path) {
            return Ok(PublicationBounds::default());
        }
        let outbox = Outbox::open(&path, false)?;
        outbox.publication_bounds(
            request.source_id.as_str(),
            category_leaf(request).as_deref(),
        )
    }
}

enum RemoteBounds {
    Found(PublicationBounds),
    Disabled,
    Unavailable(String),
}

fn category_leaf(request: &CrawlRequest) -> Option<String> {
    request
        .category
        .as_deref()
        .and_then(|category| category.rsplit('/').next())
        .map(str::trim)
        .filter(|category| !category.is_empty())
        .map(str::to_lowercase)
}

fn publication_bounds_payload(request: &CrawlRequest) -> serde_json::Value {
    let name = request.source_id.as_str();

    match category_leaf(request) {
        Some(category) => serde_json::json!({ "name": name, "category": category }),
        None => serde_json::json!({ "name": name }),
    }
}

fn automatic_date_range(
    direction: UpdateDirection,
    dates: &PublicationBounds,
    now: DateTime<Utc>,
) -> Result<Option<DateRange>> {
    match direction {
        UpdateDirection::Forward => match dates.latest.or(dates.earliest) {
            Some(start) => DateRange::new(start, now).map(Some),
            None => Ok(None),
        },
        UpdateDirection::Backward => match dates.earliest {
            Some(end) => DateRange::new(DateTime::<Utc>::UNIX_EPOCH, end).map(Some),
            None => Ok(None),
        },
    }
}

#[cfg(test)]
#[path = "../tests/unit/execution.rs"]
mod tests;
