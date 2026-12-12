import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { trackServerEvent } from "@/lib/analytics/server-events.server";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";
import type { ServerEnv } from "@/lib/server-env";

function createAuth(env: ServerEnv, db: AppDatabase) {
	return betterAuth({
		baseURL: env.BETTER_AUTH_URL,
		secret: env.BETTER_AUTH_SECRET,
		database: drizzleAdapter(db, {
			provider: "sqlite", // Turso/libSQL je SQLite-kompatibilan
			schema,
		}),
		// Samo Google prijava (bez email/password).
		socialProviders:
			env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
				? {
						google: {
							clientId: env.GOOGLE_CLIENT_ID,
							clientSecret: env.GOOGLE_CLIENT_SECRET,
						},
					}
				: {},
		// The server sits far from the database, so each query costs a long round trip: the sign-in state rides in an encrypted cookie, and Google's tokens, which the app never uses, are not rewritten on every sign-in.
		account: { storeStateStrategy: "cookie", updateAccountOnSignIn: false },
		// A signed copy of the session in a cookie, so the page's "who is signed in" call skips the database; a session revoked elsewhere stays valid here for at most five minutes.
		session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },
		databaseHooks: {
			user: {
				create: { after: () => trackServerEvent("account_created", {}) },
			},
			session: {
				create: { after: () => trackServerEvent("signed_in", {}) },
			},
		},
		// These routes trust the cached cookie and renew it, so a revoked session could keep writing through them; the app only signs in, signs out and reads the session.
		disabledPaths: [
			"/update-user",
			"/update-session",
			"/link-social",
			"/unlink-account",
			"/list-accounts",
			"/list-sessions",
		],
		// tanstackStartCookies MORA biti zadnji plugin.
		plugins: [tanstackStartCookies()],
	});
}

type AppAuth = ReturnType<typeof createAuth>;

let instance: AppAuth | undefined;
let failedToStart = false;

/** The better-auth instance, built on first use; null when sign-in is off, so callers never open the database. */
export function getAuth(): AppAuth | null {
	const settings = getSignInSettings();

	if (!settings.available) {
		return null;
	}

	if (failedToStart) {
		return null;
	}

	try {
		instance ??= createAuth(settings.env, getDb());
	} catch (error) {
		// Only the error name is logged: its message could carry a connection string or token.
		failedToStart = true;
		console.error(
			`Sign-in and sync are off: the database or sign-in failed to start (${error instanceof Error ? error.name : "unknown error"})`,
		);

		return null;
	}

	return instance;
}
