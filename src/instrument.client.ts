import * as Sentry from "@sentry/tanstackstart-react";
import { sharedInitOptions } from "@/lib/monitoring/init-options";

const dsn: string | undefined = import.meta.env.VITE_SENTRY_DSN;

// Without a DSN (a fresh clone, a deploy preview) the SDK stays off and sends nothing.
if (dsn) {
	Sentry.init({ dsn, ...sharedInitOptions() });
}
