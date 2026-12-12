import { useRouterState } from "@tanstack/react-router";

/** True on the landing page, which keeps its light palette in every theme. */
export default function useIsLanding(): boolean {
	return useRouterState({ select: (s) => s.location.pathname === "/" });
}
