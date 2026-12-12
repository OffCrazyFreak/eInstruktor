import { useTranslations } from "use-intl";

interface IGlossaryLettersProps {
	letters: string[];
}

/** Jumps to a letter of the list. */
export default function GlossaryLetters({ letters }: IGlossaryLettersProps) {
	const t = useTranslations("glossary");

	return (
		<nav aria-label={t("letters")} className="mt-4 -ml-2">
			<ul className="flex flex-wrap">
				{letters.map((letter) => (
					<li key={letter}>
						<a
							href={`#slovo-${letter}`}
							className="grid size-11 place-items-center rounded-lg font-mono text-[0.95rem] font-semibold text-ocean outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:text-[#4cc2ff]"
						>
							{letter}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
