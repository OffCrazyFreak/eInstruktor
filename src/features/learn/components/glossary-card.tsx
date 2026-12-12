import { Link } from "@tanstack/react-router";
import { BookA } from "lucide-react";
import { useTranslations } from "use-intl";

interface IGlossaryCardProps {
	count: number;
}

/** The glossary as the last card of the chapter grid, shaped like an area card. */
export default function GlossaryCard({ count }: IGlossaryCardProps) {
	const t = useTranslations("glossary");

	return (
		<Link
			to="/ucenje/pojmovnik"
			className="flex h-full flex-col rounded-[0.9rem] border border-border bg-card p-4 text-foreground outline-none transition-colors hover:border-ocean/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50"
		>
			<span className="flex items-start gap-3">
				<span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
					<BookA className="size-5" aria-hidden="true" />
				</span>

				<span className="min-w-0">
					<span className="block font-semibold leading-snug">{t("title")}</span>
					<span className="mt-1 block text-[0.88rem] leading-snug text-muted-foreground">
						{t("card.summary")}
					</span>
				</span>
			</span>

			<span className="mt-auto pt-4 text-[0.8rem] text-muted-foreground">
				{t("card.count", { count })}
			</span>
		</Link>
	);
}
