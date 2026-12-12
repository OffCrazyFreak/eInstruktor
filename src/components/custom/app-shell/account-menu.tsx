import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu-content";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import GoogleIcon from "@/components/custom/icons/google-icon";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

interface IAccountMenuProps {
	/** Inside the app the languages live in this menu instead of their own button. */
	withLanguages?: boolean;
	/** Adds a support item that opens the contact dialog. */
	withSupport?: boolean;
}

/** "Prijava" for an anonymous learner, a menu with Račun and Odjava once signed in; nothing while sign-in is off. */
export default function AccountMenu({
	withLanguages = false,
	withSupport = false,
}: IAccountMenuProps) {
	const { googleSignIn, viewer } = useAuthStatus();
	// The dialog lives here, not in the menu, because the menu content unmounts when it closes.
	const [contactOpen, setContactOpen] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const t = useTranslations("appShell.accountMenu");
	const tCommon = useTranslations("common");

	if (viewer.status === "loading") {
		// The remembered viewer fills the spot while the session loads; it is not clickable until the real session arrives.
		return viewer.hint ? (
			<span className={HEADER_CIRCLE_TAP_AREA} aria-hidden="true">
				<HeaderCircle>
					<AccountAvatar user={viewer.hint} />
				</HeaderCircle>
			</span>
		) : (
			<span className="size-10" aria-hidden="true" />
		);
	}

	if (viewer.status === "anonymous") {
		if (!googleSignIn) {
			return null;
		}

		return (
			<Button
				type="button"
				variant="outline"
				onClick={() => signInWithGoogle()}
				aria-label={tCommon("signInWithGoogle")}
				className="h-9 gap-2 rounded-full border-ink/20 bg-card px-3.5 font-semibold text-primary dark:border-white/20"
			>
				<GoogleIcon className="size-4" />
				{tCommon("signIn")}
			</Button>
		);
	}

	const { user } = viewer;

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger
					ref={triggerRef}
					aria-label={t("triggerLabel", { name: user.name })}
					className={cn(HEADER_CIRCLE_TAP_AREA, NO_CAPTURE_CLASS)}
				>
					<HeaderCircle>
						<AccountAvatar user={user} />
					</HeaderCircle>
				</DropdownMenuTrigger>

				<AccountMenuContent
					user={user}
					withLanguages={withLanguages}
					onSupport={withSupport ? () => setContactOpen(true) : undefined}
				/>
			</DropdownMenu>

			{withSupport && (
				<ContactDialog
					open={contactOpen}
					onOpenChange={setContactOpen}
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						triggerRef.current?.focus();
					}}
				/>
			)}
		</>
	);
}
