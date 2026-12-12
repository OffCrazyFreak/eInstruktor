import * as Sentry from "@sentry/tanstackstart-react";
import { sharedInitOptions } from "@/lib/monitoring/init-options";

const dsn = process.env.SENTRY_DSN;

if (dsn) {
	Sentry.init({ dsn, ...sharedInitOptions() });
}
