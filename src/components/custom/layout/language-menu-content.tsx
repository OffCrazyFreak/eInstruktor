import { LifeBuoy } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuItems from "@/components/custom/layout/language-menu-items";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ILanguageMenuContentProps {
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
	/** Adds a support item under the languages, for the phone top bar where support has no other place. */
	onSupport?: () => void;
}

/** The language menu, shared by the header icon and the sidebar row. */
export default function LanguageMenuContent({
	side = "bottom",
	onSupport,
}: ILanguageMenuContentProps) {
	const t = useTranslations("contact");
	const isLanding = useIsLanding();

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn("min-w-44 rounded-2xl p-1.5", isLanding && "force-light")}
		>
			<LanguageMenuItems />

			{onSupport && (
				<>
					<DropdownMenuSeparator />

					<DropdownMenuItem
						className="min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]"
						onSelect={onSupport}
					>
						<LifeBuoy aria-hidden="true" />
						{t("menuLabel")}
					</DropdownMenuItem>
				</>
			)}
		</DropdownMenuContent>
	);
}
