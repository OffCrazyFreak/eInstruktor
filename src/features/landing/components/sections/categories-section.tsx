import { motion } from "motion/react";
import { useTranslations } from "use-intl";
import GlassPanel from "@/features/landing/components/glass-panel";
import {
	categories,
	factsCheckedOn,
} from "@/features/landing/constants/landing-content";
import { MUTE, NAVY, OCEAN } from "@/features/landing/constants/palette";
import { reveal } from "@/features/landing/utils/reveal";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface ICategoriesSectionProps {
	reduce: boolean;
}

export default function CategoriesSection({ reduce }: ICategoriesSectionProps) {
	const t = useTranslations("landing.categories");
	const locale = useAppLocale();

	return (
		<section className="relative px-5 py-12 md:px-12">
			<div className="mx-auto max-w-5xl">
				<h2 className="font-serif text-3xl md:text-4xl">{t("title")}</h2>
				<div className="mt-8 grid gap-4 md:grid-cols-2">
					{categories.map((c, i) => (
						<motion.div
							key={c.code}
							{...reveal(reduce)}
							transition={
								reduce
									? undefined
									: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }
							}
						>
							<GlassPanel
								className={c.recommended ? "ring-2 ring-[#00aef3]" : undefined}
							>
								<div className="flex items-baseline justify-between">
									<span
										className="font-serif text-5xl italic"
										style={{ color: c.recommended ? OCEAN : NAVY }}
									>
										{c.code}
									</span>
									<span
										className="font-mono text-[0.76rem]"
										style={{ color: OCEAN }}
									>
										{t("minAge", { age: c.minAge })}
									</span>
								</div>
								<h3 className="mt-3 text-lg font-semibold">
									{t(`${c.messageKey}.title`)}
								</h3>
								<p
									className="mt-1 text-[0.95rem] font-medium"
									style={{ color: OCEAN }}
								>
									{t(`${c.messageKey}.summary`)}
								</p>
								<p
									className="mt-3 text-[0.94rem] leading-relaxed"
									style={{ color: MUTE }}
								>
									{t(`${c.messageKey}.detail`)}
								</p>
							</GlassPanel>
						</motion.div>
					))}
				</div>
				<p className="mt-4 text-[0.8rem]" style={{ color: MUTE }}>
					{t("footnote", { date: formatWrittenDay(factsCheckedOn, locale) })}
				</p>
			</div>
		</section>
	);
}
