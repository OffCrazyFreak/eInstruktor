export {};

declare const self: ServiceWorkerGlobalScope;

interface IPushMessage {
	title: string;
	body: string;
	url: string;
}

const FALLBACK: IPushMessage = { title: "Kormilo", body: "", url: "/" };

// The server builds the message, so a payload that cannot be read is a broken one and gets the fallback.
function parseMessage(data: PushMessageData | null): IPushMessage {
	try {
		return { ...FALLBACK, ...data?.json() };
	} catch {
		return FALLBACK;
	}
}

// Safari removes the subscription of a site that receives a push without showing a notification, so every push must end in showNotification.
self.addEventListener("push", (event) => {
	const message = parseMessage(event.data);

	event.waitUntil(
		self.registration.showNotification(message.title, {
			body: message.body,
			icon: "/brand/icons/icon-192.png",
			data: { url: message.url },
		}),
	);
});

async function openOrFocus(url: string) {
	const [open] = await self.clients.matchAll({
		type: "window",
		includeUncontrolled: true,
	});

	// An open tab is only brought forward, because it may hold a mock exam in progress.
	if (open) {
		await open.focus();

		return;
	}

	await self.clients.openWindow(url);
}

self.addEventListener("notificationclick", (event) => {
	event.notification.close();

	const { url } = event.notification.data as { url: string };

	event.waitUntil(openOrFocus(new URL(url, self.location.origin).href));
});
