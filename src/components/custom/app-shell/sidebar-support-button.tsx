import { LifeBuoy } from "lucide-react";
import { useTranslations } from "use-intl";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

/** The support row at the foot of the sidebar; it opens the contact dialog. */
export default function SidebarSupportButton() {
	const t = useTranslations("contact");

	return (
		<SidebarMenuItem>
			<ContactDialog>
				<SidebarMenuButton
					size="sm"
					tooltip={t("menuLabel")}
					className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
				>
					<LifeBuoy aria-hidden="true" />
					<span>{t("menuLabel")}</span>
				</SidebarMenuButton>
			</ContactDialog>
		</SidebarMenuItem>
	);
}
