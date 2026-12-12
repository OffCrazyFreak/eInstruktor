/** Copies text and says whether it worked; a hidden textarea covers browsers without the async clipboard. */
export default async function copyToClipboard(text: string): Promise<boolean> {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);

			return true;
		}
	} catch {
		// Falls through to the older way.
	}

	try {
		const textarea = document.createElement("textarea");
		textarea.value = text;
		textarea.readOnly = true;
		textarea.style.position = "fixed";
		textarea.style.opacity = "0";
		document.body.appendChild(textarea);
		textarea.select();

		const copied = document.execCommand("copy");
		document.body.removeChild(textarea);

		return copied;
	} catch {
		return false;
	}
}
