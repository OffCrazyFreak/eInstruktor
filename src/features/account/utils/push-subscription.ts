import type { z } from "zod";
import { pushSubscriptionSchema } from "@/features/account/utils/reminder-schema";
import { isPushSupported } from "@/lib/pwa/push-support";

type PushSubscriptionInput = z.infer<typeof pushSubscriptionSchema>;

type SubscribeResult =
	| { status: "subscribed"; subscription: PushSubscriptionInput }
	| { status: "denied" }
	| { status: "failed" };

export function isNotificationBlocked(): boolean {
	return "Notification" in window && Notification.permission === "denied";
}

// The browser wants the public key as bytes, and the server hands it over as base64url text.
function decodeKey(key: string): Uint8Array<ArrayBuffer> {
	const base64 = key.replace(/-/g, "+").replace(/_/g, "/");
	const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));

	return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function subscribeWithKey(
	registration: ServiceWorkerRegistration,
	publicKey: string,
): Promise<PushSubscription> {
	const options = {
		userVisibleOnly: true,
		applicationServerKey: decodeKey(publicKey),
	};

	try {
		return await registration.pushManager.subscribe(options);
	} catch {
		// A subscription made with another key blocks a new one; dropping it lets the retry through.
		await (await registration.pushManager.getSubscription())?.unsubscribe();

		return registration.pushManager.subscribe(options);
	}
}

async function permissionGranted(): Promise<boolean> {
	const permission =
		Notification.permission === "default"
			? await Notification.requestPermission()
			: Notification.permission;

	return permission === "granted";
}

async function createSubscription(
	publicKey: string,
): Promise<PushSubscriptionInput | null> {
	// The worker is only registered in a production build, and `ready` would never settle without it.
	const registration = await navigator.serviceWorker.getRegistration();

	if (!registration) {
		return null;
	}

	try {
		const subscription = await subscribeWithKey(registration, publicKey);
		const parsed = pushSubscriptionSchema.safeParse(subscription.toJSON());

		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
}

/** Asks for permission, which must follow a tap, and subscribes this browser to push. */
export async function subscribeToPush(
	publicKey: string,
): Promise<SubscribeResult> {
	if (!isPushSupported()) {
		return { status: "failed" };
	}

	if (!(await permissionGranted())) {
		return { status: "denied" };
	}

	const subscription = await createSubscription(publicKey);

	return subscription
		? { status: "subscribed", subscription }
		: { status: "failed" };
}
