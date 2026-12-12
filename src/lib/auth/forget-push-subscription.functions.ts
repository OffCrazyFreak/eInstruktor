import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

const forgetSchema = z.object({ endpoint: z.url().max(2048) });

/** Deletes this browser's push address for the signed-in learner, so a reminder cannot reach the next person who uses it; it must run before the session ends. */
export const forgetPushSubscription = createServerFn({ method: "POST" })
	.validator(forgetSchema)
	.handler(async ({ data }) => {
		const session = await getAuth()?.api.getSession({
			headers: getRequestHeaders(),
			query: { disableCookieCache: true },
		});

		if (!session) {
			throw new Error("Prijava je potrebna");
		}

		await getDb()
			.delete(pushSubscription)
			.where(
				and(
					eq(pushSubscription.endpoint, data.endpoint),
					eq(pushSubscription.userId, session.user.id),
				),
			);

		return { forgotten: true };
	});
