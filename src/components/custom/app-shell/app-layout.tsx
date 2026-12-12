import { Outlet, useMatches } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";
import AppSidebar from "@/components/custom/app-shell/app-sidebar";
import AppTopBar from "@/components/custom/app-shell/app-top-bar";
import BottomNav from "@/components/custom/app-shell/bottom-nav";
import { SIDEBAR_OFFSET_CLASS } from "@/components/custom/app-shell/sidebar-offset";
import useAppSearch from "@/components/custom/app-shell/use-app-search";
import LanguageSuggestion from "@/components/custom/layout/language-suggestion";
import RouteProgress from "@/components/custom/layout/route-progress";
import AppUpdatePrompt from "@/components/custom/pwa/app-update-prompt";
import InstallBanner from "@/components/custom/pwa/install-banner";
import WindowScrollFade from "@/components/custom/scroll-fade/window-scroll-fade";
import SearchHost from "@/components/custom/search/search-host";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import bottomBarHeight from "@/lib/bottom-bar-height";
import ProgressProvider from "@/lib/progress/progress-provider";
import { cn } from "@/lib/utils";

// Without a bottom bar the toast clears the iPhone home indicator instead, like the back to top button.
function toastBottom(barHeight: number, gap: number) {
	return barHeight > 0
		? barHeight + gap
		: `calc(env(safe-area-inset-bottom) + ${gap}px)`;
}

interface IAppLayoutProps {
	/** Invisible workers that need the progress store, such as the account sync the route mounts. */
	background?: ReactNode;
}

/** A top bar and bottom tabs on phones, a collapsible left sidebar with logo, sections, category and account from lg; immersive routes such as the lesson reader bring their own bars. */
export default function AppLayout({ background }: IAppLayoutProps) {
	const immersive = useMatches({
		// A 404 inside a full-screen route keeps the app bars, so the learner can find the way back.
		select: (matches) =>
			matches.some(
				(match) => match.staticData.immersive && match.status !== "notFound",
			),
	});

	const search = useAppSearch();

	// A toast at the bottom, where the search box puts it, has to clear the tab bar and the install banner, whose height varies.
	const [barHeight, setBarHeight] = useState(0);

	useEffect(() => {
		if (search.isOpen) {
			setBarHeight(bottomBarHeight());
		}
	}, [search.isOpen]);

	return (
		<ProgressProvider>
			<SidebarProvider
				className={cn(
					"bg-background text-foreground",
					// The language suggestion, the only top-right toast, would cover the search field on a phone; hidden instead of dismissed, it comes back after.
					search.isOpen &&
						"[&_[data-sonner-toaster][data-x-position=right][data-y-position=top]]:invisible",
					// The open dialog turns off taps on the whole page, toasts included.
					search.isOpen && "[&_[data-sonner-toaster]]:pointer-events-auto",
				)}
			>
				<RouteProgress />
				<AppSidebar onSearch={search.openSearch} />

				<div className="min-w-0 flex-1">
					{!immersive && <AppTopBar onSearch={search.openSearch} />}

					<div
						className={cn(
							!immersive &&
								"pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-12",
						)}
					>
						<Outlet />
					</div>
				</div>

				{/* Content fades out above the tab bar or the page edge instead of being cut off; it hides at the end of the page. */}
				<WindowScrollFade className={SIDEBAR_OFFSET_CLASS} />

				{!immersive && <BottomNav />}
				{!immersive && <InstallBanner aboveTabBar />}
				<AppUpdatePrompt />

				{search.isOpen && <SearchHost onOpenChange={search.setIsOpen} />}

				{/* Toasts are drawn over dialogs at the top of the screen, where the search box is, so they move to the bottom while it is open. */}
				<Toaster
					position={search.isOpen ? "bottom-center" : "top-center"}
					// Sonner's own gaps are 24 px, and 16 px below 600 px wide.
					offset={{ bottom: toastBottom(barHeight, 24) }}
					mobileOffset={{ bottom: toastBottom(barHeight, 16) }}
				/>
				<LanguageSuggestion />
			</SidebarProvider>

			{background}
		</ProgressProvider>
	);
}
