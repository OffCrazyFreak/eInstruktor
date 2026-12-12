import type { Locale } from "@/lib/i18n/locales";

// Endings that change with case, gender or number. Cutting them lets "sidra" find "sidro"; changes inside a word (prsluk, prsluci) need an `aka` entry.
const ENDINGS: Record<Locale, RegExp> = {
	hr: /(?:ama|ima|ova|eva|om|em|og|eg|oj|ih|im|[aeiou])$/,
	en: /(?:es|s)$/,
	de: /(?:en|er|es|e|n|s)$/,
	it: /[aeio]$/,
};

const MIN_STEM = 3;

/** Lower case without marks, so "čvor", "cvor" and "ČVOR" are the same; đ and ß have no base letter in Unicode. */
export function fold(text: string): string {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.replaceAll("đ", "d")
		.replaceAll("ß", "ss");
}

export function foldedWords(text: string): string[] {
	return fold(text).match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** The part of a folded word that stays the same in its other forms. */
export function stem(word: string, locale: Locale): string {
	const cut = word.replace(ENDINGS[locale], "");

	return cut.length >= MIN_STEM ? cut : word;
}
