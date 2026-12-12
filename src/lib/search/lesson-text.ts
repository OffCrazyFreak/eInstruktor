import type { ILesson, LessonBlock } from "@/content/types";
import type { Locale } from "@/lib/i18n/locales";
import { foldedWords } from "@/lib/search/search-text";
import { matchStrength, queryWords } from "@/lib/search/text-search";

const WORDS_BEFORE = 6;
const WORDS_SHOWN = 22;

function plain(markdown: string): string {
	return markdown
		.replace(/\*+/g, "")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/^\s*(?:-|\d+\.)\s+/gm, "");
}

function blockPassages(block: LessonBlock): string[] {
	switch (block.type) {
		case "text":
		case "warning":
		case "source-note":
			return [plain(block.markdown)];
		case "example":
			return [block.title ?? "", plain(block.markdown)];
		case "remember":
			return [block.title ?? "", ...block.items.map(plain)];
		case "table":
			return [
				block.caption ?? "",
				...block.rows.map((row) => plain(row.join(", "))),
			];
		case "visual":
			return [block.caption ?? ""];
		case "check":
			return [];
	}
}

/** The lesson's readable text, one passage per paragraph, point or table row. */
export function lessonPassages(lesson: ILesson): string[] {
	return lesson.blocks.flatMap(blockPassages).filter(Boolean);
}

/** The words around the first place the query appears, to show why a lesson was found; null when only its title or summary matched. */
export function lessonExcerpt(
	lesson: ILesson,
	query: string,
	locale: Locale,
): string | null {
	const wanted = queryWords(query, locale);

	for (const passage of lessonPassages(lesson)) {
		const words = passage.split(/\s+/).filter(Boolean);
		const at = words.findIndex((word) =>
			foldedWords(word).some((part) =>
				wanted.some((one) => matchStrength(one, part) > 0),
			),
		);

		if (at >= 0) {
			const start = Math.max(0, at - WORDS_BEFORE);
			const end = start + WORDS_SHOWN;

			return [
				start > 0 ? "..." : "",
				words.slice(start, end).join(" "),
				end < words.length ? "..." : "",
			].join("");
		}
	}

	return null;
}
