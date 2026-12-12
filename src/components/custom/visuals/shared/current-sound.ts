let stopCurrent: (() => void) | null = null;

/** One sound at a time on the page: a player that starts stops the one that played last, itself included. */
export function takeOverSound(stop: () => void) {
	stopCurrent?.();
	stopCurrent = stop;
}
