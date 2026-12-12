import type { LinkProps } from "@tanstack/react-router";
import type { AppNavPath } from "@/components/custom/app-shell/app-nav-items";
import type { AreaSlug } from "@/content/types";
import areasIndex from "@/content/voditelj-brodice/areas-index";
import lectureZero from "@/content/voditelj-brodice/lecture-0";
import type { PracticeMode } from "@/lib/practice/practice-search";

/** A lesson or an area of the course (its title is read in the language of the page), a page of the learn section, or the name of a practice mode in `appShell.practiceLinks`. */
type NavLinkLabel =
	| { lesson: string }
	| { area: AreaSlug }
	| { page: "glossary" }
	| {
			key:
				| "byArea"
				| "mixed"
				| "dueToday"
				| "wrongAnswers"
				| "weakAreas"
				| "bookmarked"
				| "oralExam";
	  };

export interface IAppNavLink {
	label: NavLinkLabel;
	link: LinkProps;
	/** Compared with the current path (and `?mode=` on practice sets) to mark the link active; the longest match wins. */
	matchKey: string;
	/** Ties a count to the link; links without one show no badge. */
	badge?: NavBadgeKey;
}

/** What a sub-link counts, so the sidebar can show it without the link knowing the course. */
export type NavBadgeKey =
	| { kind: "area-progress"; area: AreaSlug }
	| { kind: "practice-count"; mode: PracticeMode }
	| { kind: "oral-due" };

/** A section's row: where its label goes and the subpages under its chevron. */
interface IAppNavSection {
	/** The overview page the label links to. */
	overview: LinkProps;
	links: IAppNavLink[];
}

// Each mode opens the same set-up sheet as its card on the practice page, so the learner picks the area, length and level first.
function practiceLink(
	label: NavLinkLabel,
	mode: PracticeMode,
	counts = true,
): IAppNavLink {
	return {
		label,
		link: { to: "/vjezba", search: { sheet: mode } },
		matchKey: `/vjezba/serija?mode=${mode}`,
		badge: counts ? { kind: "practice-count", mode } : undefined,
	};
}

const LEARN_LINKS: IAppNavLink[] = [
	{
		label: { lesson: lectureZero.slug },
		link: {
			to: "/ucenje/$area/$lesson",
			params: { area: lectureZero.area, lesson: lectureZero.slug },
		},
		matchKey: `/ucenje/${lectureZero.area}/${lectureZero.slug}`,
	},
	...areasIndex.map((area) => ({
		label: { area: area.slug },
		link: { to: "/ucenje/$area", params: { area: area.slug } } as LinkProps,
		matchKey: `/ucenje/${area.slug}`,
		badge: { kind: "area-progress", area: area.slug } as NavBadgeKey,
	})),
	{
		label: { page: "glossary" },
		link: { to: "/ucenje/pojmovnik" },
		matchKey: "/ucenje/pojmovnik",
	},
];

const PRACTICE_LINKS: IAppNavLink[] = [
	practiceLink({ key: "byArea" }, "podrucje", false),
	practiceLink({ key: "mixed" }, "mjesovito", false),
	practiceLink({ key: "dueToday" }, "ponavljanje"),
	practiceLink({ key: "wrongAnswers" }, "pogresni"),
	practiceLink({ key: "weakAreas" }, "slabo"),
	practiceLink({ key: "bookmarked" }, "oznaceno"),
	{
		label: { key: "oralExam" },
		link: { to: "/vjezba/usmeno" },
		matchKey: "/vjezba/usmeno",
		badge: { kind: "oral-due" },
	},
];

/** Sections that open as an accordion in the sidebar; Početna, Ispit and Napredak are plain links. The label of each goes to its overview page, the chevron opens the subpages. */
export const APP_NAV_SECTIONS: Partial<Record<AppNavPath, IAppNavSection>> = {
	"/ucenje": { overview: { to: "/ucenje" }, links: LEARN_LINKS },
	"/vjezba": { overview: { to: "/vjezba" }, links: PRACTICE_LINKS },
};

function matches(key: string, current: string) {
	return current === key || current.startsWith(`${key}/`);
}

/** The one link that matches the current location best, so a lesson marks its chapter and the overview stays exact. */
export function activeNavLink(
	links: IAppNavLink[],
	current: string,
): IAppNavLink | undefined {
	return links
		.filter((link) => matches(link.matchKey, current))
		.sort((first, second) => second.matchKey.length - first.matchKey.length)[0];
}
