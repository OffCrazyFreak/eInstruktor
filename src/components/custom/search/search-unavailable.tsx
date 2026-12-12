import { useEffect } from "react";
import toastError from "@/lib/errors/toast-error";

interface ISearchUnavailableProps {
	onOpenChange: (open: boolean) => void;
}

/** Stands in for the search box when its code did not load (no signal, or an old tab after a new release), so the rest of the app keeps working. */
export default function SearchUnavailable({
	onOpenChange,
}: ISearchUnavailableProps) {
	useEffect(() => {
		toastError("searchUnavailable");
		onOpenChange(false);
	}, [onOpenChange]);

	return null;
}
