import { CopyIcon } from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import copyToClipboard from "@/lib/copy-to-clipboard";
import { cn } from "@/lib/utils";

interface ICopyableTextProps {
	text: string;
	/** Makes the text a link, for an e-mail address. */
	href?: string;
	copyLabel: string;
	copiedMessage: string;
	className?: string;
}

/** A piece of text with a ghost copy button next to it. */
export default function CopyableText({
	text,
	href,
	copyLabel,
	copiedMessage,
	className,
}: ICopyableTextProps) {
	const t = useTranslations("contact");

	async function copy() {
		if (await copyToClipboard(text)) {
			toast.success(copiedMessage);

			return;
		}

		toast.error(t("copyFailed"));
	}

	return (
		<span className={cn("inline-flex items-center gap-1", className)}>
			{href ? (
				<a href={href} className="underline-offset-4 hover:underline">
					{text}
				</a>
			) : (
				<span>{text}</span>
			)}

			<Tooltip>
				<TooltipTrigger asChild>
					<Button
						type="button"
						variant="ghost"
						size="icon-sm"
						aria-label={copyLabel}
						onClick={copy}
					>
						<CopyIcon aria-hidden="true" />
					</Button>
				</TooltipTrigger>

				<TooltipContent>{copyLabel}</TooltipContent>
			</Tooltip>
		</span>
	);
}
