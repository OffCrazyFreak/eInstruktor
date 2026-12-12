import AnalyticsOptOut from "@/features/legal/components/analytics-opt-out";
import LegalSection from "@/features/legal/components/legal-section";
import useLegalTags from "@/features/legal/hooks/use-legal-tags";
import useLegalTranslations from "@/features/legal/hooks/use-legal-translations";

type Block = string | Record<string, string>;

interface ILegalSectionsProps {
	page: "privacy" | "terms";
}

/** Draws a legal page from its messages: a string block is a paragraph, an object block is a list, so adding a section needs no code. */
export default function LegalSections({ page }: ILegalSectionsProps) {
	const t = useLegalTranslations(page);
	const tags = useLegalTags();
	const sections = t.raw("sections") as Record<
		string,
		{ title: string; blocks: Record<string, Block> }
	>;

	return Object.entries(sections).map(([sectionId, section]) => (
		<LegalSection key={sectionId} title={section.title}>
			{Object.entries(section.blocks).map(([blockId, block]) => {
				const key = `sections.${sectionId}.blocks.${blockId}`;

				if (blockId === "optOutSwitch") {
					return <AnalyticsOptOut key={blockId} label={t(key)} />;
				}

				if (typeof block === "string") {
					return <p key={blockId}>{t.rich(key, tags)}</p>;
				}

				return (
					<ul key={blockId}>
						{Object.keys(block).map((itemId) => (
							<li key={itemId}>{t.rich(`${key}.${itemId}`, tags)}</li>
						))}
					</ul>
				);
			})}
		</LegalSection>
	));
}
