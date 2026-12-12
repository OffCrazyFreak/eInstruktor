import { spell } from "@/components/custom/visuals/phonetic-alphabet/phonetic-data";

interface IGlossaryLetterHeadingProps {
	letter: string;
}

/** The letter with its radio code word, so the alphabet the exam asks for is practised on the way. */
export default function GlossaryLetterHeading({
	letter,
}: IGlossaryLetterHeadingProps) {
	const [spelled] = spell(letter);
	// Č, Š and the like have no code word of their own, and "0-9" is not a letter.
	const codeWord =
		letter.length === 1 && !spelled?.hasMark ? spelled?.word?.itu : undefined;

	return (
		<h2
			id={`slovo-${letter}`}
			className="mt-8 flex scroll-mt-20 items-baseline gap-3 border-b-2 border-ocean/30 pb-2 dark:border-[#4cc2ff]/30"
		>
			<span className="font-serif text-3xl leading-none">{letter}</span>
			{codeWord && (
				<span
					lang="en"
					className="font-mono text-[0.78rem] font-normal tracking-[0.12em] text-ocean dark:text-[#4cc2ff]"
				>
					{codeWord}
				</span>
			)}
		</h2>
	);
}
