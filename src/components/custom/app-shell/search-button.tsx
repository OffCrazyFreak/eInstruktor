import { Search } from "lucide-react";
import { useTranslations } from "use-intl";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";

interface ISearchButtonProps {
	onClick: () => void;
}

/** The magnifier in the phone top bar. */
export default function SearchButton({ onClick }: ISearchButtonProps) {
	const t = useTranslations("search");

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={t("title")}
			aria-haspopup="dialog"
			className={HEADER_CIRCLE_TAP_AREA}
		>
			<HeaderCircle>
				<Search className="size-4" aria-hidden="true" />
			</HeaderCircle>
		</button>
	);
}
