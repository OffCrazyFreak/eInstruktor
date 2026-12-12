export function isPushSupported(): boolean {
	return (
		"serviceWorker" in navigator &&
		"PushManager" in window &&
		"Notification" in window
	);
}

async function currentSubscription(): Promise<PushSubscription | null> {
	if (!isPushSupported()) {
		return null;
	}

	const registration = await navigator.serviceWorker.getRegistration();

	return (await registration?.pushManager.getSubscription()) ?? null;
}

/** The push address of this browser, or null when it holds no subscription. */
export async function localPushEndpoint(): Promise<string | null> {
	return (await currentSubscription())?.endpoint ?? null;
}

/** Drops this browser's subscription, so a reminder cannot reach the next person who uses it; the server forgets the address when the push service answers that it is gone. */
export async function unsubscribeFromPush(): Promise<void> {
	await (await currentSubscription())?.unsubscribe();
}
