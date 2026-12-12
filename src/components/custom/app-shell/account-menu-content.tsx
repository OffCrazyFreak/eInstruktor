import { Link } from "@tanstack/react-router";
import { LifeBuoy, LogOut, UserRound } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuItems from "@/components/custom/layout/language-menu-items";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import {
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import type { IViewer } from "@/lib/auth/auth-status-context";
import useSignOut from "@/lib/auth/use-sign-out";
import { cn } from "@/lib/utils";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

interface IAccountMenuContentProps {
	user: IViewer;
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
	/** Inside the app the languages live in this menu instead of their own button. */
	withLanguages?: boolean;
	/** Adds a support item under the languages; the caller owns the contact dialog it opens. */
	onSupport?: () => void;
}

/** Name, Račun and Odjava, shared by the top bar menu and the sidebar footer. */
export default function AccountMenuContent({
	user,
	side = "bottom",
	withLanguages = false,
	onSupport,
}: IAccountMenuContentProps) {
	const signOut = useSignOut();
	const t = useTranslations("appShell.accountMenu");
	const tLanguage = useTranslations("languageSwitch");
	const tContact = useTranslations("contact");
	const isLanding = useIsLanding();

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn("w-64 rounded-2xl p-1.5", isLanding && "force-light")}
		>
			<DropdownMenuLabel className={cn("px-3 py-2", NO_CAPTURE_CLASS)}>
				<span className="block truncate font-semibold">{user.name}</span>
				<span className="block truncate text-[0.82rem] font-normal text-muted-foreground">
					{user.email}
				</span>
			</DropdownMenuLabel>

			<DropdownMenuSeparator />

			<DropdownMenuItem asChild className={MENU_ITEM}>
				<Link to="/racun">
					<UserRound aria-hidden="true" />
					{t("account")}
				</Link>
			</DropdownMenuItem>

			{withLanguages && (
				<DropdownMenuGroup aria-label={tLanguage("title")}>
					<DropdownMenuSeparator />

					<DropdownMenuLabel className="px-3 pt-2 pb-1 text-[0.82rem] font-normal text-muted-foreground">
						{tLanguage("title")}
					</DropdownMenuLabel>

					<LanguageMenuItems />
				</DropdownMenuGroup>
			)}

			{onSupport && (
				<>
					<DropdownMenuSeparator />

					<DropdownMenuItem className={MENU_ITEM} onSelect={onSupport}>
						<LifeBuoy aria-hidden="true" />
						{tContact("menuLabel")}
					</DropdownMenuItem>
				</>
			)}

			<DropdownMenuSeparator />

			<DropdownMenuItem className={MENU_ITEM} onSelect={() => signOut()}>
				<LogOut aria-hidden="true" />
				{t("signOut")}
			</DropdownMenuItem>
		</DropdownMenuContent>
	);
}
