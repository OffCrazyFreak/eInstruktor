import {
	ARROW_FACES,
	BRAND_MARK_VIEW_BOX,
	WHEEL_PATH,
} from "@/components/custom/layout/brand-mark-shape";

interface IBrandMarkProps {
	className?: string;
}

// The wood tones repeat WOOD and WOOD_LIGHT from brand-mark-shape.ts, because Tailwind needs literal class names.
export default function BrandMark({ className = "size-8" }: IBrandMarkProps) {
	return (
		<svg
			viewBox={BRAND_MARK_VIEW_BOX}
			aria-hidden="true"
			className={`shrink-0 text-[#7a3f1a] dark:text-[#a8622f] ${className}`}
		>
			<path d={WHEEL_PATH} fill="currentColor" fillRule="evenodd" />

			{ARROW_FACES.map((face) => (
				<polygon key={face.points} points={face.points} fill={face.fill} />
			))}
		</svg>
	);
}
