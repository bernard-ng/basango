use chrono::Utc;
use tempfile::tempdir;
use url::Url;

use super::*;

fn article() -> Article {
    Article {
        hash: crate::domain::ArticleHash::new("11111111111111111111111111111111").unwrap(),
        title: "Title".into(),
        body: "Body".into(),
        link: Url::parse("https://example.com/one").unwrap(),
        source_id: crate::domain::SourceId::new("example").unwrap(),
        categories: vec!["news".into()],
        metadata: None,
        published_at: Utc::now(),
    }
}

#[test]
fn forwarded_rows_stay_forwarded_when_saved_again() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    let article = article();

    assert_eq!(outbox.save(&article).unwrap(), DeliveryStatus::Pending);
    outbox.mark_forwarded(&article.hash).unwrap();
    assert_eq!(outbox.save(&article).unwrap(), DeliveryStatus::Forwarded);
}

#[test]
fn delivery_intent_is_persisted_with_the_article_and_completed() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    let article = article();
    let intent = DeliveryIntent {
        run_id: "019c0000-0000-7000-8000-000000000001".into(),
        agent_id: "pi-01".into(),
        source_id: article.source_id.clone(),
        article_hash: article.hash.clone(),
        started_at: Utc::now(),
    };

    assert_eq!(
        outbox.save_with_delivery_intent(&article, &intent).unwrap(),
        DeliveryStatus::Pending
    );
    let pending = outbox.pending_delivery_intents(10).unwrap();
    assert_eq!(pending.len(), 1);
    assert_eq!(pending[0].run_id, intent.run_id);
    assert_eq!(pending[0].article_hash, article.hash);

    outbox
        .mark_delivery_intent_queued(&intent.run_id, article.hash.as_str())
        .unwrap();
    assert_eq!(outbox.pending_delivery_intents(10).unwrap().len(), 1);
    assert_eq!(outbox.stats().unwrap().delivery_intents_pending, 1);

    outbox
        .complete_delivery_intent(&intent.run_id, article.hash.as_str(), true)
        .unwrap();
    assert_eq!(outbox.stats().unwrap().delivery_intents_pending, 0);
}

#[test]
fn clearing_articles_cascades_to_delivery_intents() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    let article = article();
    outbox
        .save_with_delivery_intent(
            &article,
            &DeliveryIntent {
                run_id: "019c0000-0000-7000-8000-000000000002".into(),
                agent_id: "pi-01".into(),
                source_id: article.source_id.clone(),
                article_hash: article.hash.clone(),
                started_at: Utc::now(),
            },
        )
        .unwrap();

    assert_eq!(outbox.clear().unwrap(), 1);
    assert_eq!(outbox.stats().unwrap().delivery_intents_pending, 0);
}

#[test]
fn claim_reserves_pending_rows() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    outbox.save(&article()).unwrap();

    let claimed = outbox
        .claim("worker-1", None, 10, false, Duration::minutes(15))
        .unwrap();
    assert_eq!(claimed.len(), 1);
    assert_eq!(claimed[0].claimed_by.as_deref(), Some("worker-1"));

    let second = outbox
        .claim("worker-2", None, 10, false, Duration::minutes(15))
        .unwrap();
    assert!(second.is_empty());
}

#[test]
fn retry_all_claims_non_retryable_failures_after_a_client_fix() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    let article = article();
    outbox.save(&article).unwrap();
    outbox
        .mark_failed(&article.hash, "HTTP 400 from an old payload", false)
        .unwrap();

    assert!(
        outbox
            .claim("normal", None, 10, false, Duration::minutes(15))
            .unwrap()
            .is_empty()
    );
    assert_eq!(
        outbox
            .claim("manual", None, 10, true, Duration::minutes(15))
            .unwrap()
            .len(),
        1
    );
}

#[test]
fn releasing_a_claim_makes_an_interrupted_batch_available_again() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    outbox.save(&article()).unwrap();
    assert_eq!(
        outbox
            .claim("interrupted", None, 10, false, Duration::minutes(15))
            .unwrap()
            .len(),
        1
    );

    assert_eq!(outbox.release_claim("interrupted").unwrap(), 1);
    assert_eq!(
        outbox
            .claim("replacement", None, 10, false, Duration::minutes(15))
            .unwrap()
            .len(),
        1
    );
}

#[test]
fn clear_empties_the_outbox_without_removing_its_schema() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    outbox.save(&article()).unwrap();

    assert_eq!(outbox.clear().unwrap(), 1);
    assert!(
        outbox
            .claim("worker", None, 10, true, Duration::minutes(15))
            .unwrap()
            .is_empty()
    );
    assert_eq!(outbox.clear().unwrap(), 0);
}

#[test]
fn stats_summarize_delivery_and_claim_state() {
    let directory = tempdir().unwrap();
    let path = directory.path().join("outbox.db");
    let outbox = Outbox::open(&path, true).unwrap();
    let first = article();
    outbox.save(&first).unwrap();
    outbox
        .claim("worker", None, 1, false, Duration::minutes(15))
        .unwrap();

    let mut second = article();
    second.hash = crate::domain::ArticleHash::new("22222222222222222222222222222222").unwrap();
    second.link = Url::parse("https://example.com/two").unwrap();
    outbox.save(&second).unwrap();
    outbox.mark_failed(&second.hash, "temporary", true).unwrap();

    let mut third = article();
    third.hash = crate::domain::ArticleHash::new("33333333333333333333333333333333").unwrap();
    third.link = Url::parse("https://example.com/three").unwrap();
    outbox.save(&third).unwrap();
    outbox.mark_forwarded(&third.hash).unwrap();

    assert_eq!(
        outbox.stats().unwrap(),
        OutboxStats {
            total: 3,
            pending: 1,
            forwarded: 1,
            failed: 1,
            retryable_failed: 1,
            claimed: 1,
            delivery_intents_pending: 0,
            delivery_intents_failed: 0,
        }
    );
}

#[test]
fn publication_bounds_cover_locally_fetched_articles_of_one_source() {
    use chrono::TimeZone;

    let directory = tempdir().unwrap();
    let outbox = Outbox::open(&directory.path().join("outbox.db"), true).unwrap();
    let earliest = Utc.with_ymd_and_hms(2026, 8, 1, 10, 0, 0).unwrap();
    let latest = Utc.with_ymd_and_hms(2026, 8, 22, 20, 36, 57).unwrap();
    let mut first = article();
    first.published_at = earliest;
    first.categories = vec!["Santé".into()];
    let mut second = article();
    second.hash = crate::domain::ArticleHash::new("22222222222222222222222222222222").unwrap();
    second.link = Url::parse("https://example.com/two").unwrap();
    second.published_at = latest;
    outbox.save(&first).unwrap();
    outbox.save(&second).unwrap();

    let all = outbox.publication_bounds("example", None).unwrap();
    assert_eq!(all.earliest, Some(earliest));
    assert_eq!(all.latest, Some(latest));

    let news = outbox.publication_bounds("example", Some("news")).unwrap();
    assert_eq!(news.earliest, Some(latest));
    assert_eq!(news.latest, Some(latest));

    assert!(
        outbox
            .publication_bounds("unknown", None)
            .unwrap()
            .is_empty()
    );
}
