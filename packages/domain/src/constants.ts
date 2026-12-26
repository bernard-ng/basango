// Written by version.mjs with every other version of the project.
export const APP_VERSION = "0.2.5";

export const BIAS = ["neutral", "slightly", "partisan", "extreme"] as const;
export const RELIABILITY = ["trusted", "reliable", "average", "low_trust", "unreliable"] as const;
export const TRANSPARENCY = ["high", "medium", "low"] as const;
export const SENTIMENT = ["positive", "neutral", "negative"] as const;

export const DEFAULT_PAGINATION_LIMIT = 12;
export const DEFAULT_PAGINATION_PAGE = 1;
export const DEFAULT_PAGINATION_MAX_LIMIT = 100;

export const DEFAULT_PUBLICATION_GRAPH_DAYS = 30;
export const DEFAULT_TIMEZONE = "Africa/Lubumbashi";

export const DEFAULT_CATEGORY = "divers-autres";
