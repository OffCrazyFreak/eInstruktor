import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

interface ISignInConsentProps {
	className?: string;
}

// Terms bind only a user who knew or should have known them, so the sign-in places name and link both pages.
export default function SignInConsent({ className }: ISignInConsentProps) {
	const { googleSignIn } = useAuthStatus();
	const t = useTranslations("auth");

	if (!googleSignIn) {
		return null;
	}

	return (
		<p
			className={cn(
				"text-[0.8rem] leading-snug text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-foreground",
				className,
			)}
		>
			{t.rich("consent", {
				terms: (chunks: ReactNode) => (
					<Link to="/uvjeti-koristenja">{chunks}</Link>
				),
				privacy: (chunks: ReactNode) => (
					<Link to="/pravila-privatnosti">{chunks}</Link>
				),
			})}
		</p>
	);
}
