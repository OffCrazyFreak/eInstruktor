import { ChevronsUpDown } from "lucide-react";
import { useTranslations } from "use-intl";
import AccountAvatar from "@/components/custom/app-shell/account-avatar";
import AccountMenuContent from "@/components/custom/app-shell/account-menu-content";
import GoogleIcon from "@/components/custom/icons/google-icon";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { NO_CAPTURE_CLASS } from "@/lib/analytics/posthog-config";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";

const AVATAR =
	"grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-sidebar-accent text-sidebar-accent-foreground";

/** Sign-in for an anonymous learner, the account menu once signed in; nothing while sign-in is off. */
export default function SidebarAccount() {
	const { googleSignIn, viewer } = useAuthStatus();
	const t = useTranslations("appShell");
	const tCommon = useTranslations("common");

	if (viewer.status === "loading") {
		// The remembered name and photo fill the row while the session loads; only the email is still missing.
		return (
			<SidebarMenuItem>
				{viewer.hint ? (
					<div
						className={`flex h-12 items-center gap-2 px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 ${NO_CAPTURE_CLASS}`}
						aria-hidden="true"
					>
						<span className={AVATAR}>
							<AccountAvatar user={viewer.hint} />
						</span>
						<span className="min-w-0 flex-1 truncate font-semibold">
							{viewer.hint.name}
						</span>
					</div>
				) : (
					<Skeleton className="h-12 w-full rounded-md" />
				)}
			</SidebarMenuItem>
		);
	}

	if (viewer.status === "anonymous") {
		if (!googleSignIn) {
			return null;
		}

		return (
			<SidebarMenuItem>
				<SidebarMenuButton
					size="lg"
					tooltip={tCommon("signInWithGoogle")}
					onClick={() => signInWithGoogle()}
				>
					<span className="grid size-8 shrink-0 place-items-center rounded-full border border-sidebar-border bg-white">
						<GoogleIcon className="size-4" />
					</span>
					<span className="grid flex-1 text-left leading-tight">
						<span className="truncate font-semibold">
							{tCommon("signInWithGoogle")}
						</span>
						<span className="truncate text-xs text-sidebar-foreground/70">
							{t("sidebar.saveProgress")}
						</span>
					</span>
				</SidebarMenuButton>
			</SidebarMenuItem>
		);
	}

	const { user } = viewer;

	return (
		<SidebarMenuItem>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<SidebarMenuButton
						size="lg"
						className={NO_CAPTURE_CLASS}
						// The tooltip is drawn outside the button, so it needs the no-capture class of its own.
						tooltip={{
							children: t("accountMenu.triggerLabel", { name: user.name }),
							className: NO_CAPTURE_CLASS,
						}}
						aria-label={t("accountMenu.triggerLabel", { name: user.name })}
					>
						<span className={AVATAR}>
							<AccountAvatar user={user} />
						</span>
						<span className="grid flex-1 text-left leading-tight">
							<span className="truncate font-semibold">{user.name}</span>
							<span className="truncate text-xs text-sidebar-foreground/70">
								{user.email}
							</span>
						</span>
						<ChevronsUpDown aria-hidden="true" className="ml-auto" />
					</SidebarMenuButton>
				</DropdownMenuTrigger>

				<AccountMenuContent user={user} side="right" withLanguages />
			</DropdownMenu>
		</SidebarMenuItem>
	);
}
