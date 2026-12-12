import { SITE_ORIGIN } from "@/lib/seo/site";

interface IVapidConfig {
	publicKey: string;
	privateKey: string;
	// The push services want a contact for the sender; the site address is enough and holds no personal data. Always https, so a local sign-in URL cannot make every send fail.
	subject: string;
}

/** The push keys, or null where they are not set, so the feature then stays off instead of failing. */
export function getVapidConfig(
	env: Record<string, string | undefined> = process.env,
): IVapidConfig | null {
	const publicKey = env.VAPID_PUBLIC_KEY;
	const privateKey = env.VAPID_PRIVATE_KEY;

	if (!publicKey || !privateKey) {
		return null;
	}

	return { publicKey, privateKey, subject: SITE_ORIGIN };
}
