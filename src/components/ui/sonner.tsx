"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useResolvedTheme } from "@/lib/theme/theme-mode";

// Toasts are white with navy text in the light theme and navy with white text in the dark one. Sonner draws the action button in the toast's opposite colours, so it comes out navy with white text on a white toast and white with navy text on a navy one.
// Important, because sonner sets its own `--normal-*` colours on the same element with a more specific selector.
const TOAST_COLORS =
	"[--normal-bg:var(--paper)]! [--normal-text:var(--ink)]! [--normal-border:var(--ink)]! dark:[--normal-bg:#002c78]! dark:[--normal-text:#ffffff]! dark:[--normal-border:rgb(255_255_255/0.35)]!";

// Sonner's focus ring is 40 % black, which disappears on a navy toast; two rings in the toast's own colours show on both.
const FOCUS_RING =
	"[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:focus-visible:[box-shadow:0_0_0_2px_var(--normal-bg),0_0_0_4px_var(--normal-text)]!";

// Sonner's own colours (the rich types, the spinner, loading toasts) follow this theme. It is always "light" or "dark", never "system", because Sonner keeps a device listener once it has seen "system".
function Toaster({ ...props }: ToasterProps) {
	const theme = useResolvedTheme();

	return (
		<Sonner
			theme={theme}
			position="top-center"
			richColors
			className={`toaster group ${TOAST_COLORS}`}
			// Every toast except success, error, info and warning, which keep Sonner's own colours because `richColors` is on.
			toastOptions={{
				classNames: {
					closeButton: `[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!border-(--normal-border) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:hover:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:hover:!text-(--normal-text) ${FOCUS_RING}`,
					actionButton: FOCUS_RING,
					description:
						"[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text)/80",
					cancelButton: `[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!bg-(--normal-text)/15 [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text) ${FOCUS_RING}`,
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
