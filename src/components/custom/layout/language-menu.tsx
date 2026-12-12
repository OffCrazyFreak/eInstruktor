import { Languages } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import LanguageMenuContent from "@/components/custom/layout/language-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface ILanguageMenuProps {
	/** Adds a support item under the languages that opens the contact dialog. */
	withSupport?: boolean;
}

/** A round icon in the site header and the phone top bar, drawn like the account and category buttons, that opens the languages. */
export default function LanguageMenu({
	withSupport = false,
}: ILanguageMenuProps) {
	const t = useTranslations("languageSwitch");
	const locale = useAppLocale();
	// The dialog lives here, not in the menu, because the menu content unmounts when it closes.
	const [contactOpen, setContactOpen] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger
					ref={triggerRef}
					aria-label={t("changeCurrent", { language: LOCALE_NAMES[locale] })}
					className={HEADER_CIRCLE_TAP_AREA}
				>
					<HeaderCircle>
						<Languages aria-hidden="true" className="size-4" />
					</HeaderCircle>
				</DropdownMenuTrigger>

				<LanguageMenuContent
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
