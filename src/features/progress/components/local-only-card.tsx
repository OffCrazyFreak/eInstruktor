import { HardDrive } from "lucide-react";
import { useTranslations } from "use-intl";
import GoogleSignInButton from "@/components/custom/auth/google-sign-in-button";
import SignInConsent from "@/components/custom/auth/sign-in-consent";

/** The quiet note for anonymous learners; it promises only what sign-in does today. */
export default function LocalOnlyCard() {
	const t = useTranslations("progress.localOnly");

	return (
		<section
			aria-labelledby="local-only-title"
			className="rounded-[0.9rem] border border-dashed border-ink/25 p-4 dark:border-white/20"
		>
			<h2
				id="local-only-title"
				className="flex items-center gap-2 font-semibold"
			>
				<HardDrive
					className="size-4 text-ocean dark:text-[#4cc2ff]"
					aria-hidden="true"
				/>
				{t("title")}
			</h2>
			<p className="mt-2 text-[0.92rem] leading-relaxed text-muted-foreground">
				{t("description")}
			</p>
			<GoogleSignInButton className="mt-4" />
			<SignInConsent className="mt-2" />
		</section>
	);
}
