import { motion } from "motion/react";
import { useTranslations } from "use-intl";
import FreeChip from "@/features/landing/components/free-chip";
import GlassPanel from "@/features/landing/components/glass-panel";
import {
	costs,
	factsCheckedOn,
	harbours,
} from "@/features/landing/constants/landing-content";
import { MUTE, NAVY, OCEAN } from "@/features/landing/constants/palette";
import { reveal } from "@/features/landing/utils/reveal";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IFreeSectionProps {
	reduce: boolean;
}

export default function FreeSection({ reduce }: IFreeSectionProps) {
	const t = useTranslations("landing.pricing");
	const locale = useAppLocale();

	return (
		<section className="relative px-5 py-12 md:px-12">
			<div className="mx-auto max-w-5xl">
				<motion.div {...reveal(reduce)}>
					<GlassPanel>
						<div className="grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-center">
							<div>
								<h2 className="font-serif text-3xl md:text-4xl">
									{t("title")}
								</h2>
								<p
									className="mt-3 text-[1rem] leading-relaxed"
									style={{ color: MUTE }}
								>
									{t("description")}
								</p>
								<div className="mt-4 flex flex-wrap gap-3">
									<FreeChip />
									<span
										className="font-mono text-[0.76rem]"
										style={{ color: OCEAN }}
									>
										{t("noAds")}
									</span>
								</div>
							</div>
							<ul className="space-y-2 text-[0.94rem]">
								{costs.map((c) => (
									<li
										key={c.id}
										className="flex items-center justify-between gap-4 border-b pb-2"
										style={{ borderColor: "rgba(0,44,120,0.12)" }}
									>
										<span>{t(`costs.${c.id}.label`)}</span>
										<span
											className="shrink-0 whitespace-nowrap font-mono text-[0.85rem]"
											style={{ color: NAVY }}
										>
											{c.id === "course"
												? t("approximateRange", { from: c.from, to: c.to })
												: t("approximate", { amount: c.amount })}
										</span>
									</li>
								))}
								<li
									className="pt-1 text-[0.8rem]"
									style={{ color: "rgba(0,44,120,0.6)" }}
								>
									{t("footnote", {
										date: formatWrittenDay(factsCheckedOn, locale),
									})}
								</li>
							</ul>
						</div>
						<div
							className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.76rem]"
							style={{ color: MUTE }}
						>
							{harbours.map((h) => (
								<span key={h.id}>{t(`harbours.${h.id}`)}</span>
							))}
						</div>
					</GlassPanel>
				</motion.div>
			</div>
		</section>
	);
}
