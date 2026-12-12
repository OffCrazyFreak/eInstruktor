import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
	AZOP_URL,
	CONTACT_EMAIL,
	GPC_URL,
	ISSUES_URL,
	LICENSE_URL,
} from "@/features/legal/constants/legal";

type Chunks = ReactNode;

function outside(href: string) {
	return function OutsideLink(chunks: Chunks) {
		return (
			<a href={href} target="_blank" rel="noreferrer">
				{chunks}
			</a>
		);
	};
}

/** Every tag the legal texts may use, so a message can link anywhere without page code knowing which. */
export default function useLegalTags() {
	return {
		b: (chunks: Chunks) => <strong>{chunks}</strong>,
		contact: (chunks: Chunks) => (
			<a href={`mailto:${CONTACT_EMAIL}`}>{chunks}</a>
		),
		issues: outside(ISSUES_URL),
		license: outside(LICENSE_URL),
		azop: outside(AZOP_URL),
		gpc: outside(GPC_URL),
		privacy: (chunks: Chunks) => (
			<Link to="/pravila-privatnosti">{chunks}</Link>
		),
		terms: (chunks: Chunks) => <Link to="/uvjeti-koristenja">{chunks}</Link>,
		account: (chunks: Chunks) => <Link to="/racun">{chunks}</Link>,
	};
}
