import { MessageSquareWarning } from "lucide-react";
import { useTranslations } from "use-intl";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import { Button } from "@/components/ui/button";

interface IReportQuestionButtonProps {
	questionId: string;
}

/** A small icon button that opens the contact dialog so a learner can tell us a question is wrong. */
export default function ReportQuestionButton({
	questionId,
}: IReportQuestionButtonProps) {
	const t = useTranslations("contact");

	return (
		<ContactDialog questionId={questionId}>
			<Button
				type="button"
				variant="ghost"
				size="icon"
				className="-mt-1.5 -mr-2 shrink-0 text-muted-foreground"
				aria-label={t("reportQuestion")}
				// A native title, because a tooltip would reopen when the dialog hands focus back.
				title={t("reportQuestion")}
			>
				<MessageSquareWarning aria-hidden="true" />
			</Button>
		</ContactDialog>
	);
}
