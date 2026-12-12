import { ChevronDown } from "lucide-react";
import { useTranslations } from "use-intl";
import type { IExamOffice } from "@/content/course-types";
import { EXAM_OFFICES_CHECKED_ON } from "@/content/voditelj-brodice/exam-offices";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IOfficeNotesCardProps {
	office: IExamOffice;
}

function sourceName(url: string): string {
	return new URL(url).hostname.replace(/^www\./, "");
}

/** Candidate reports from one exam office, folded so it never pushes the learner's own plan aside. */
export default function OfficeNotesCard({ office }: IOfficeNotesCardProps) {
	const t = useTranslations("home.officeNotes");
	const locale = useAppLocale();

	return (
		<details className="group rounded-2xl border border-border bg-card px-4">
			<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
				<span className="min-w-0">
					<span className="block text-[0.95rem] font-semibold">
						{t("title")}
					</span>
					<span className="block text-[0.85rem] text-muted-foreground">
						{office.name}
					</span>
				</span>
				<ChevronDown
					className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
					aria-hidden="true"
				/>
			</summary>

			<div className="pb-4">
				<p className="text-[0.85rem] leading-snug text-muted-foreground">
					{t("disclaimer")}
				</p>

				<ul className="mt-3 space-y-3">
					{office.notes.map((note) => (
						<li key={`${note.when}-${note.source}`}>
							<p className="text-[0.92rem] leading-snug">{note.text}</p>
							<p className="flex flex-wrap items-center gap-x-2 text-[0.78rem] text-muted-foreground">
								<span className="font-mono">{note.when}</span>
								<a
									href={note.source}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-h-11 items-center text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
								>
									{t("source", { source: sourceName(note.source) })}
								</a>
							</p>
						</li>
					))}
				</ul>

				<p className="mt-2 text-[0.78rem] text-muted-foreground">
					{t("checkedOn", {
						date: formatWrittenDay(EXAM_OFFICES_CHECKED_ON, locale),
					})}
				</p>
			</div>
		</details>
	);
}
