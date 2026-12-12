import { Outlet } from "@tanstack/react-router";
import Footer from "@/components/custom/layout/footer";
import Header from "@/components/custom/layout/header";
import LanguageSuggestion from "@/components/custom/layout/language-suggestion";
import RouteProgress from "@/components/custom/layout/route-progress";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import AppUpdatePrompt from "@/components/custom/pwa/app-update-prompt";
import InstallBanner from "@/components/custom/pwa/install-banner";
import { Toaster } from "@/components/ui/sonner";

export default function SiteLayout() {
	const isLanding = useIsLanding();

	// The landing is a scroll-driven day-to-night scene with its own palette, so it ignores the dark theme.
	return (
		<div className={isLanding ? "force-light" : undefined}>
			<RouteProgress />
			<Header />
			<Outlet />
			<Footer />
			<InstallBanner />
			<AppUpdatePrompt />
			<Toaster />
			<LanguageSuggestion />
		</div>
	);
}
