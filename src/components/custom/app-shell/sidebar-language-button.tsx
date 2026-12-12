import { ChevronsUpDown, Languages } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuContent from "@/components/custom/layout/language-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { LOCALE_FLAGS, LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

/** The language row at the foot of the sidebar; it opens the language menu to the side. */
export default function SidebarLanguageButton() {
	const locale = useAppLocale();
	const t = useTranslations("languageSwitch");

	return (
		<SidebarMenuItem>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<SidebarMenuButton tooltip={t("change")}>
						<Languages aria-hidden="true" />
						<span>{t("title")}</span>
						<span
							lang={locale}
							className="ml-auto flex items-center gap-2 text-sidebar-foreground/70"
						>
							<span aria-hidden="true">{LOCALE_FLAGS[locale]}</span>
							{LOCALE_NAMES[locale]}
						</span>
						<ChevronsUpDown aria-hidden="true" className="shrink-0" />
					</SidebarMenuButton>
				</DropdownMenuTrigger>

				<LanguageMenuContent side="right" />
			</DropdownMenu>
		</SidebarMenuItem>
	);
}
