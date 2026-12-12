import { Check } from "lucide-react";
import { useLocale } from "use-intl";
import useLocaleHref from "@/components/custom/layout/use-locale-href";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { saveLanguageChoice } from "@/lib/i18n/language-preference";
import {
	ENABLED_LOCALES,
	LOCALE_FLAGS,
	LOCALE_NAMES,
} from "@/lib/i18n/locales";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

/** One menu item per language, with its flag, for the language menu and the account menu. The items are plain links, so the page loads again in the new language, and the language is part of the address. */
export default function LanguageMenuItems() {
	const current = useLocale();
	const hrefFor = useLocaleHref();

	return ENABLED_LOCALES.map((locale) => {
		const active = locale === current;

		return (
			<DropdownMenuItem
				key={locale}
				asChild
				className={MENU_ITEM}
				textValue={LOCALE_NAMES[locale]}
			>
				<a
					href={hrefFor(locale)}
					hrefLang={locale}
					lang={locale}
					aria-current={active ? "true" : undefined}
					onClick={() => saveLanguageChoice(locale)}
				>
					<span aria-hidden="true" className="text-lg leading-none">
						{LOCALE_FLAGS[locale]}
					</span>
					{LOCALE_NAMES[locale]}
					{active && <Check aria-hidden="true" className="ml-auto" />}
				</a>
			</DropdownMenuItem>
		);
	});
}
