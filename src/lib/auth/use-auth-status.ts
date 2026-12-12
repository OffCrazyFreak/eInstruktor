import { useContext } from "react";
import {
	AuthStatusContext,
	type IAuthStatus,
} from "@/lib/auth/auth-status-context";

export default function useAuthStatus(): IAuthStatus {
	return useContext(AuthStatusContext);
}

// While the session is still loading the visitor is most likely anonymous, so the button stays and the page does not jump.
export function canOfferSignIn({ googleSignIn, viewer }: IAuthStatus): boolean {
	return googleSignIn && viewer.status !== "signed-in";
}

// The remembered viewer already fills the account spot while the session loads.
export function showsAccountMenu({ viewer }: IAuthStatus): boolean {
	return (
		viewer.status === "signed-in" ||
		(viewer.status === "loading" && viewer.hint !== null)
	);
}
