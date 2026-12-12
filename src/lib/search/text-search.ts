import type { Locale } from "@/lib/i18n/locales";
import { foldedWords, stem } from "@/lib/search/search-text";

interface ISearchText {
	words: string[];
	/** Croatian text in a course in another language, so Croatian endings count. */
	croatian?: boolean;
}

interface ISearchField extends ISearchText {
	weight: number;
}

export interface ISearchEntry<T> {
	item: T;
	/** What the item is called, each name as its words; the first one is the title. */
	names: ISearchText[];
	fields: ISearchField[];
}

interface ISearchInput {
	text: string;
	croatian?: boolean;
}

interface IQueryWord {
	word: string;
	stem: string;
}

// A shorter piece inside a word matches by chance too often.
const MIN_INSIDE = 4;

const NAME_BONUS = 1000;

// A pasted page of text would otherwise freeze a phone.
const MAX_QUERY_WORDS = 10;

/** Prepares an item once, so every key press only compares ready words. */
export function searchEntry<T>(
	item: T,
	names: ISearchInput[],
	fields: (ISearchInput & { weight: number })[],
): ISearchEntry<T> {
	return {
		item,
		names: names.map(({ text, croatian }) => ({
			words: foldedWords(text),
			croatian,
		})),
		fields: fields.map(({ weight, text, croatian }) => ({
			weight,
			words: foldedWords(text),
			croatian,
		})),
	};
}

export function queryWords(query: string, locale: Locale): IQueryWord[] {
	return foldedWords(query)
		.slice(0, MAX_QUERY_WORDS)
		.map((word) => ({ word, stem: stem(word, locale) }));
}

/** How well one word of the query fits one word of a text: the same word, another form of it, or a part inside it (German compounds). */
export function matchStrength(query: IQueryWord, word: string): number {
	if (word === query.word) {
		return 3;
	}

	if (word.startsWith(query.stem)) {
		return 2;
	}

	return query.stem.length >= MIN_INSIDE && word.includes(query.stem) ? 1 : 0;
}

function fieldScore(query: IQueryWord, { weight, words }: ISearchField) {
	let best = 0;

	for (const word of words) {
		best = Math.max(best, matchStrength(query, word));
	}

	return best * weight;
}

/** The query is the whole name, in any form: "sidra" for "sidro", but not for "masa sidra". */
function isName(words: IQueryWord[], name: string[]): boolean {
	return (
		name.length === words.length &&
		name.every((part) => words.some((word) => matchStrength(word, part) > 1))
	);
}

/** Every item that has all the words of the query, the best match first. */
export function searchEntries<T>(
	entries: ISearchEntry<T>[],
	query: string,
	locale: Locale,
): T[] {
	const words = queryWords(query, locale);
	const croatianWords = queryWords(query, "hr");

	if (words.length === 0) {
		return [];
	}

	return entries
		.map((entry) => {
			const scores = words.map((word, position) =>
				Math.max(
					...entry.fields.map((field) =>
						fieldScore(
							field.croatian ? (croatianWords[position] ?? word) : word,
							field,
						),
					),
				),
			);
			const found = scores.every((score) => score > 0);
			const bonus = entry.names.some((name) =>
				isName(name.croatian ? croatianWords : words, name.words),
			)
				? NAME_BONUS
				: 0;

			return {
				entry,
				score: found ? bonus + scores.reduce((sum, one) => sum + one, 0) : 0,
			};
		})
		.filter(({ score }) => score > 0)
		.sort(
			(first, second) =>
				second.score - first.score ||
				(first.entry.names[0]?.words.length ?? 0) -
					(second.entry.names[0]?.words.length ?? 0),
		)
		.map(({ entry }) => entry.item);
}
