import type { ReactNode } from "react";
import { useTranslations } from "use-intl";

type RichTags = Record<string, (chunks: ReactNode) => ReactNode>;

interface ILegalTranslator {
	(key: string): string;
	rich(key: string, tags: RichTags): ReactNode;
	raw(key: string): unknown;
}

/**
 * The legal pages walk their own message tree, so their keys are built at run time from keys that exist by construction.
 * use-intl only types literal keys, which is why this one translator takes plain strings; check-messages still checks every key in every language.
 */
export default function useLegalTranslations(
	page: "privacy" | "terms",
): ILegalTranslator {
	return useTranslations(`legal.${page}`) as unknown as ILegalTranslator;
}
