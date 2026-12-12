import { useTranslations } from "use-intl";
import GoogleIcon from "@/components/custom/icons/google-icon";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

interface IGoogleSignInButtonProps {
	className?: string;
	/** Where to come back after sign-in; the current page by default. */
	returnTo?: string;
}

/** The Google sign-in button, or a plain note when sign-in is not configured on this server. */
export default function GoogleSignInButton({
	className,
	returnTo,
}: IGoogleSignInButtonProps) {
	const { googleSignIn } = useAuthStatus();
	const t = useTranslations("auth");
	const tCommon = useTranslations("common");

	if (!googleSignIn) {
		return (
			<p className={cn("text-[0.9rem] text-muted-foreground", className)}>
				{t("signInOff")}
			</p>
		);
	}

	return (
		<Button
			type="button"
			onClick={() => {
				track("sign_in_started", { provider: "google" });
				signInWithGoogle(returnTo);
			}}
			className={cn("h-12 gap-2 rounded-full px-6 font-semibold", className)}
		>
			<GoogleIcon className="size-4" />
			{tCommon("signInWithGoogle")}
		</Button>
	);
}
