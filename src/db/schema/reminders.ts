import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { user } from "./auth";

export const studyReminder = sqliteTable("study_reminder", {
	userId: text("user_id")
		.primaryKey()
		.references(() => user.id, { onDelete: "cascade" }),

	enabled: integer("enabled", { mode: "boolean" }).notNull().default(false),

	// Local wall-clock time in the learner's own zone, as HH:mm.
	timeOfDay: text("time_of_day").notNull().default("08:30"),

	// An IANA zone such as Europe/Zagreb, so the 08:30 follows the learner when they travel.
	timeZone: text("time_zone").notNull().default("Europe/Zagreb"),

	// The language of the notification text.
	locale: text("locale").notNull().default("hr"),

	// The local date (YYYY-MM-DD) of the last reminder sent, so a retry within the same day sends nothing twice.
	lastSentOn: text("last_sent_on"),

	updatedAt: integer("updated_at", { mode: "timestamp" })
		.notNull()
		.$defaultFn(() => new Date())
		.$onUpdateFn(() => new Date()),
});

export const pushSubscription = sqliteTable(
	"push_subscription",
	{
		// The push service address of one browser on one device; it is unique and doubles as the key.
		endpoint: text("endpoint").primaryKey(),

		userId: text("user_id")
			.notNull()
			.references(() => user.id, { onDelete: "cascade" }),

		p256dh: text("p256dh").notNull(),

		auth: text("auth").notNull(),

		createdAt: integer("created_at", { mode: "timestamp" })
			.notNull()
			.$defaultFn(() => new Date()),
	},
	(table) => [index("push_subscription_user_idx").on(table.userId)],
);
