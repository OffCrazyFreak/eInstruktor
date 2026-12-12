import { ChevronsUp } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import bottomBarHeight from "@/lib/bottom-bar-height";
import scrollToTop from "@/lib/scroll-to-top";
import { cn } from "@/lib/utils";

/** Far enough down that the button answers a real problem instead of nagging. */
const THRESHOLD_PX = 600;

/** Mounted once in the root, so every page has it; it only shows after a long scroll. */
export default function BackToTopButton() {
	const [visible, setVisible] = useState(false);
	const [barHeight, setBarHeight] = useState(0);
	const t = useTranslations("layout");

	useEffect(() => {
		let frame = 0;

		function update() {
			setVisible(window.scrollY > THRESHOLD_PX);
			setBarHeight(bottomBarHeight());
		}

		function onScroll() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		}

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);

		// A bottom bar such as the install banner can appear or go while the page is idle.
		const observer = new MutationObserver(onScroll);
		observer.observe(document.body, { childList: true, subtree: true });

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	return (
		// Click-through, so the hidden button leaves no dead zone in the corner. Without a bottom bar it sits near the screen edge.
		<div
			style={
				{
					"--bar":
						barHeight > 0 ? `${barHeight}px` : "env(safe-area-inset-bottom)",
				} as CSSProperties
			}
			className="pointer-events-none fixed right-4 bottom-[calc(var(--bar)+1rem)] z-[45] md:right-6 md:bottom-[calc(var(--bar)+1.5rem)]"
		>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button
						type="button"
						size="icon"
						aria-label={t("backToTop")}
						onClick={scrollToTop}
						// inert also clears the tab order and the accessibility tree, which opacity alone leaves behind.
						inert={!visible}
						className={cn(
							"pointer-events-auto size-12 rounded-full shadow-lg md:size-14 [&_svg]:size-6! md:[&_svg]:size-7!",
							"transition duration-300 motion-reduce:transition-none",
							visible ? "scale-100 opacity-100" : "scale-75 opacity-0",
						)}
					>
						<ChevronsUp aria-hidden="true" />
					</Button>
				</TooltipTrigger>
				<TooltipContent>{t("backToTop")}</TooltipContent>
			</Tooltip>
		</div>
	);
}
