import { ChevronsUpDown, Languages } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuContent from "@/components/custom/layout/language-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_FLAGS, LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

/** The language row in the phone menu sheet; it opens the language menu under it. */
export default function MenuLanguageRow() {
	const locale = useAppLocale();
	const t = useTranslations("languageSwitch");

	return (
		<DropdownMenu>
			<DropdownMenuTrigger className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-base font-medium text-ink/80 transition-colors hover:bg-tint hover:text-ink">
				<Languages aria-hidden="true" className="size-4" />
				<span>{t("title")}</span>
				<span lang={locale} className="ml-auto flex items-center gap-2">
					<span aria-hidden="true">{LOCALE_FLAGS[locale]}</span>
					{LOCALE_NAMES[locale]}
				</span>
				<ChevronsUpDown aria-hidden="true" className="size-4 shrink-0" />
			</DropdownMenuTrigger>

			<LanguageMenuContent />
		</DropdownMenu>
	);
}
