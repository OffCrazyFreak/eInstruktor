import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import AccountMenu from "@/components/custom/app-shell/account-menu";
import LevelChip from "@/components/custom/app-shell/level-chip";
import SearchButton from "@/components/custom/app-shell/search-button";
import BrandMark from "@/components/custom/layout/brand-mark";
import LanguageMenu from "@/components/custom/layout/language-menu";
import Wordmark from "@/components/custom/layout/wordmark";
import useAuthStatus, { showsAccountMenu } from "@/lib/auth/use-auth-status";
import useHideOnScroll from "@/lib/use-hide-on-scroll";

interface IAppTopBarProps {
	onSearch: (() => void) | undefined;
}

/** Phones only: from lg the logo, category and account live in the left rail. It slides away while scrolling down. */
export default function AppTopBar({ onSearch }: IAppTopBarProps) {
	const hidden = useHideOnScroll();
	const t = useTranslations("common");
	const accountMenu = showsAccountMenu(useAuthStatus());

	return (
		<header
			data-hidden={hidden}
			className="sticky top-0 z-40 border-b border-border bg-background/90 pt-[env(safe-area-inset-top)] backdrop-blur-md transition-[top] duration-200 ease-out [view-transition-name:app-top-bar] data-[hidden=true]:top-[calc(-3.5rem-1px-env(safe-area-inset-top))] data-[hidden=true]:focus-within:top-0 lg:hidden"
		>
			<div className="flex h-14 items-center justify-between gap-3 px-4">
				<Link
					to="/"
					className="flex items-center gap-2 rounded-lg"
					aria-label={t("homeLinkLabel")}
				>
					<span className="min-[400px]:hidden">
						<BrandMark />
					</span>
					<span className="hidden min-[400px]:inline">
						<Wordmark />
					</span>
				</Link>

				<div className="flex items-center gap-1">
					{onSearch && <SearchButton onClick={onSearch} />}
					{!accountMenu && <LanguageMenu withSupport />}

					<LevelChip />

					<AccountMenu withLanguages withSupport />
				</div>
			</div>
		</header>
	);
}
