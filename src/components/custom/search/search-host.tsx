import { XIcon } from "lucide-react";
import { type ComponentType, lazy, Suspense, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import keepEnterFromResults from "@/components/custom/search/keep-enter-from-results";
import SearchCommand from "@/components/custom/search/search-command";
import type { ISearchResultsProps } from "@/components/custom/search/search-results";
import SearchUnavailable from "@/components/custom/search/search-unavailable";
import { CommandInput } from "@/components/ui/command";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";

interface ISearchHostProps {
	onOpenChange: (open: boolean) => void;
}

// The results are their own chunk; `lazy` keeps its first result for good, so only a failed download gets a fresh loader, at the next open.
let searchResults = createSearchResults();
let downloadFailed = false;

function createSearchResults() {
	return lazy<ComponentType<ISearchResultsProps>>(() =>
		import("@/components/custom/search/search-results").catch(() => {
			downloadFailed = true;

			return { default: SearchUnavailable };
		}),
	);
}

function searchResultsForOpen() {
	if (downloadFailed) {
		downloadFailed = false;
		searchResults = createSearchResults();
	}

	return searchResults;
}

// A tap on a toast, which sits outside the box, would otherwise close the search.
function keepOpenOnToast(event: Event) {
	if (
		event.target instanceof Element &&
		event.target.closest("[data-sonner-toaster]")
	) {
		event.preventDefault();
	}
}

/** Mounted while the search is open; the field stays the same element while the results download, so a phone keyboard stays up. */
export default function SearchHost({ onOpenChange }: ISearchHostProps) {
	const t = useTranslations("search");
	const tCommon = useTranslations("common");
	const [query, setQuery] = useState("");
	const [SearchResults] = useState(searchResultsForOpen);
	const listRef = useRef<HTMLDivElement>(null);

	function handleQueryChange(next: string) {
		setQuery(next);
		listRef.current?.scrollTo({ top: 0 });
	}

	return (
		<Dialog open onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				onInteractOutside={keepOpenOnToast}
				className="top-3 translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-xl"
			>
				<DialogTitle className="sr-only">{t("title")}</DialogTitle>
				<DialogDescription className="sr-only">
					{t("description")}
				</DialogDescription>

				<SearchCommand label={t("title")}>
					<CommandInput
						value={query}
						onValueChange={handleQueryChange}
						placeholder={t("placeholder")}
						enterKeyHint="search"
					>
						<button
							type="button"
							onClick={() => onOpenChange(false)}
							onKeyDown={keepEnterFromResults}
							aria-label={tCommon("close")}
							className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
						>
							<XIcon className="size-5" aria-hidden="true" />
						</button>
					</CommandInput>

					<Suspense fallback={null}>
						<SearchResults
							query={query}
							listRef={listRef}
							onOpenChange={onOpenChange}
						/>
					</Suspense>
				</SearchCommand>
			</DialogContent>
		</Dialog>
	);
}
