import BrandMark from "@/components/custom/layout/brand-mark";

// The wheel stands in for the first "o", so screen readers get the plain name instead of "K rmilo".
export default function Wordmark() {
	return (
		<span className="inline-flex items-center text-2xl font-semibold tracking-tight text-ink">
			<span className="sr-only">Kormilo</span>

			<span aria-hidden="true" className="inline-flex items-center">
				<span className="text-[#00aef3]">K</span>
				<BrandMark className="-mx-[0.1em] size-[1em]" />
				rmilo
			</span>
		</span>
	);
}
