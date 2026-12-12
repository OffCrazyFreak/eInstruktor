import { useId } from "react";
import { useLocale, useTranslations } from "use-intl";
import useLocaleHref from "@/components/custom/layout/use-locale-href";
import { saveLanguageChoice } from "@/lib/i18n/language-preference";
import { ENABLED_LOCALES, LOCALE_NAMES } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

interface ILanguageSwitchProps {
	className?: string;
}

/** The settings control: links to the same page in each language. They are plain links, so the page loads again in the new language and works without scripts. */
export default function LanguageSwitch({ className }: ILanguageSwitchProps) {
	const current = useLocale();
	const t = useTranslations("languageSwitch");
	const labelId = useId();
	const hrefFor = useLocaleHref();

	return (
		<div className={className}>
			<p id={labelId} className="text-[0.95rem] leading-6 font-semibold">
				{t("title")}
			</p>
			<p className="text-[0.85rem] text-muted-foreground">{t("hint")}</p>
			<nav
				aria-labelledby={labelId}
				className="mt-2 grid gap-1 rounded-full bg-muted p-1"
				style={{
					gridTemplateColumns: `repeat(${ENABLED_LOCALES.length}, minmax(0, 1fr))`,
				}}
			>
				{ENABLED_LOCALES.map((locale) => {
					const active = locale === current;

					return (
						<a
							key={locale}
							href={hrefFor(locale)}
							hrefLang={locale}
							lang={locale}
							aria-current={active ? "true" : undefined}
							onClick={() => saveLanguageChoice(locale)}
							className={cn(
								"flex min-h-11 items-center justify-center rounded-full px-2 text-[0.9rem] font-semibold text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none",
								active && "bg-primary text-primary-foreground",
							)}
						>
							{LOCALE_NAMES[locale]}
						</a>
					);
				})}
			</nav>
		</div>
	);
}
