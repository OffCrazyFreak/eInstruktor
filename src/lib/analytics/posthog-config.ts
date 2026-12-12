// The project token is public by design: it ships in the browser bundle and can only send events, never read them.
export const POSTHOG_TOKEN = "phc_sg5XEVrgxJsFXfvq6d9nTFZQq8TxNq8xv6cnAQdmmVtR";

export const POSTHOG_INGEST_HOST = "https://eu.i.posthog.com";

export const POSTHOG_UI_HOST = "https://eu.posthog.com";

// PostHog skips clicks on, and text inside, an element with this class; it marks every place that shows a name or email.
export const NO_CAPTURE_CLASS = "ph-no-capture";
