import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import CopyableText from "@/components/custom/contact/copyable-text";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { CONTACT_EMAIL } from "@/lib/contact";

interface IContactDialogProps {
	/** The button that opens the dialog; leave it out and control `open` instead, for a dialog opened from a menu item. */
	children?: ReactNode;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Where focus goes on close when there is no trigger button to return to. */
	onCloseAutoFocus?: (event: Event) => void;
	/** Set when the dialog reports a wrong question: the learner is asked to name it. */
	questionId?: string;
}

/** A small dialog with our e-mail address and a copy button; for a question it also shows the question's id. */
export default function ContactDialog({
	children,
	open,
	onOpenChange,
	onCloseAutoFocus,
	questionId,
}: IContactDialogProps) {
	const t = useTranslations("contact");

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			{children && <DialogTrigger asChild>{children}</DialogTrigger>}

			<DialogContent
				onCloseAutoFocus={onCloseAutoFocus}
				// Focus lands on the dialog, not the copy button, so its tooltip does not pop open by itself.
				onOpenAutoFocus={(event) => {
					event.preventDefault();
					(event.currentTarget as HTMLElement).focus();
				}}
			>
				<DialogHeader>
					<DialogTitle>
						{questionId ? t("questionTitle") : t("title")}
					</DialogTitle>

					<DialogDescription>
						{questionId ? t("questionDescription") : t("description")}
					</DialogDescription>
				</DialogHeader>

				<CopyableText
					text={CONTACT_EMAIL}
					href={`mailto:${CONTACT_EMAIL}`}
					copyLabel={t("copyEmail")}
					copiedMessage={t("emailCopied")}
					className="font-semibold"
				/>

				{questionId && (
					<p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
						{t("questionId")}
						<CopyableText
							text={questionId}
							copyLabel={t("copyQuestionId")}
							copiedMessage={t("questionIdCopied")}
							className="font-mono text-foreground"
						/>
					</p>
				)}
			</DialogContent>
		</Dialog>
	);
}
