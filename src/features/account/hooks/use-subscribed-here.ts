import { useQuery } from "@tanstack/react-query";
import { isPushSupported, localPushEndpoint } from "@/lib/pwa/push-support";
import { SUBSCRIBED_HERE_KEY } from "@/lib/query/reminder-query-keys";

/** True when the server holds this browser's push address, false when it does not, undefined while unknown or when the browser has no push. */
export default function useSubscribedHere(
	registeredEndpoints: string[],
): boolean | undefined {
	const { data: endpoint } = useQuery({
		queryKey: SUBSCRIBED_HERE_KEY,
		queryFn: localPushEndpoint,
		gcTime: 0,
	});

	// A browser without push cannot turn it on here, so there is nothing to offer.
	if (!isPushSupported() || endpoint === undefined) {
		return undefined;
	}

	return endpoint !== null && registeredEndpoints.includes(endpoint);
}
