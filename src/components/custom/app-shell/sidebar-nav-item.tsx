import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import type { IAppNavItem } from "@/components/custom/app-shell/app-nav-items";
import {
	APP_NAV_SECTIONS,
	activeNavLink,
	type IAppNavLink,
} from "@/components/custom/app-shell/app-nav-links";
import SidebarSubLink from "@/components/custom/app-shell/sidebar-sub-link";
import useNavBadges from "@/components/custom/app-shell/use-nav-badges";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	SidebarMenuAction,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import useCourse from "@/lib/content/course-context";
import useAreas from "@/lib/content/use-areas";

// The global link colour would otherwise tint every row blue.
const LINK_COLOR =
	"text-sidebar-foreground hover:text-sidebar-accent-foreground";

interface ISidebarNavItemProps {
	item: IAppNavItem;
	/** Where the learner is now: the path, plus `?mode=` on a practice set. */
	current: string;
	/** Only one section is open at a time, so the sidebar decides which. */
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

/** A plain link, or a section whose label goes to its overview and whose chevron opens its subpages. */
export default function SidebarNavItem({
	item,
	current,
	open,
	onOpenChange,
}: ISidebarNavItemProps) {
	const { to, labelKey, icon: Icon } = item;
	const t = useTranslations("appShell");
	const label = t(`nav.${labelKey}`);
	const section = APP_NAV_SECTIONS[to];
	const badgeFor = useNavBadges();
	const course = useCourse();
	const areas = useAreas();

	function linkTitle(label: IAppNavLink["label"]): string {
		if ("key" in label) {
			return t(`practiceLinks.${label.key}`);
		}

		if ("page" in label) {
			return t(`learnLinks.${label.page}`);
		}

		if ("area" in label) {
			return (
				areas.find((area) => area.slug === label.area)?.title ?? label.area
			);
		}

		return (
			course.lessons.find((lesson) => lesson.slug === label.lesson)?.title ?? ""
		);
	}

	const active = current === to || current.startsWith(`${to}/`);

	if (!section) {
		return (
			<SidebarMenuItem>
				<SidebarMenuButton asChild isActive={active} tooltip={label}>
					<Link to={to} className={LINK_COLOR}>
						<Icon aria-hidden="true" />
						<span>{label}</span>
					</Link>
				</SidebarMenuButton>
			</SidebarMenuItem>
		);
	}

	const activeLink = active ? activeNavLink(section.links, current) : undefined;

	return (
		<Collapsible
			asChild
			open={open}
			onOpenChange={onOpenChange}
			className="group/collapsible"
		>
			<SidebarMenuItem>
				<SidebarMenuButton asChild isActive={active} tooltip={label}>
					<Link
						{...section.overview}
						className={LINK_COLOR}
						// Going to a section's overview opens it, also when another section's chevron was used last. On the icon rail the tap still goes to the page.
						onClick={() => onOpenChange(true)}
					>
						<Icon aria-hidden="true" />
						<span>{label}</span>
					</Link>
				</SidebarMenuButton>

				<CollapsibleTrigger asChild>
					<SidebarMenuAction
						aria-label={t(
							open ? "sidebar.closeSection" : "sidebar.openSection",
							{ label },
						)}
					>
						<ChevronRight
							aria-hidden="true"
							className="transition-transform group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none"
						/>
					</SidebarMenuAction>
				</CollapsibleTrigger>

				<CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
					<SidebarMenuSub>
						{section.links.map((entry) => {
							const badge = badgeFor(entry);
							const entryLabel = linkTitle(entry.label);

							return (
								<SidebarMenuSubItem key={entry.matchKey}>
									<SidebarSubLink
										link={entry.link}
										label={entryLabel}
										badge={badge}
										isActive={activeLink?.matchKey === entry.matchKey}
									/>
								</SidebarMenuSubItem>
							);
						})}
					</SidebarMenuSub>
				</CollapsibleContent>
			</SidebarMenuItem>
		</Collapsible>
	);
}
