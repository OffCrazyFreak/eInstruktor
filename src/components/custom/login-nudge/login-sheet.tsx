import { Cloud } from "lucide-react";
import { useTranslations } from "use-intl";
import GoogleSignInButton from "@/components/custom/auth/google-sign-in-button";
import SignInConsent from "@/components/custom/auth/sign-in-consent";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";

interface ILoginSheetProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
}

// Promises only what sign-in does today (UX research section 8): no reminders, no email.
export default function LoginSheet({
	open,
	onOpenChange,
	title,
}: ILoginSheetProps) {
	const t = useTranslations("loginNudge");

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
			>
				<SheetScrollBody>
					<span className="grid size-12 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
						<Cloud className="size-6" aria-hidden="true" />
					</span>

					<SheetTitle className="mt-4 font-serif text-xl">{title}</SheetTitle>
					<SheetDescription asChild>
						<div className="mt-2 space-y-2 text-[0.95rem] leading-relaxed">
							<p>{t("free")}</p>
							<p>{t("localOnly")}</p>
						</div>
					</SheetDescription>

					<GoogleSignInButton className="mt-4 w-full" />
					<SignInConsent className="mt-2 text-center" />

					<SheetClose asChild>
						<Button
							type="button"
							variant="ghost"
							className="mt-2 h-12 w-full rounded-full text-[1rem] font-semibold"
						>
							{t("notNow")}
						</Button>
					</SheetClose>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
