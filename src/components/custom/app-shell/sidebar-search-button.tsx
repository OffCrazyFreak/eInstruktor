import { Search } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useTranslations } from "use-intl";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

interface ISidebarSearchButtonProps {
	onClick: () => void;
}

function subscribe() {
	return () => undefined;
}

/** The search row under the logo, with the shortcut of the learner's keyboard. */
export default function SidebarSearchButton({
	onClick,
}: ISidebarSearchButtonProps) {
	const t = useTranslations("search");
	const isMac = useSyncExternalStore(
		subscribe,
		() => /Mac/.test(navigator.userAgent),
		() => false,
	);

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton
					variant="outline"
					tooltip={t("title")}
					onClick={onClick}
					aria-haspopup="dialog"
					aria-keyshortcuts="Control+K Meta+K"
				>
					<Search aria-hidden="true" />
					<span>{t("title")}</span>
					<span
						aria-hidden="true"
						className="ml-auto font-mono text-[0.7rem] text-sidebar-foreground/70 group-data-[collapsible=icon]:hidden"
					>
						{isMac ? "⌘K" : t("shortcut")}
					</span>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
