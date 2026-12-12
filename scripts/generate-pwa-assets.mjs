// One-off generator for the favicons, app icons, iOS launch screens and shortcut tiles. Run from the repo root:
//   SHARP_FROM=/path/to/folder/with/sharp/ node scripts/generate-pwa-assets.mjs
// sharp is not a dependency of the app: install it in a throwaway folder (npm i sharp) and point SHARP_FROM at it.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const requireFrom = createRequire(
	path.join(process.env.SHARP_FROM ?? ROOT, "noop.js"),
);
const sharp = requireFrom("sharp");
const requireApp = createRequire(path.join(ROOT, "noop.js"));
const { createElement } = requireApp("react");
const { renderToStaticMarkup } = requireApp("react-dom/server");
const lucide = requireApp("lucide-react");
const { ARROW_FACES, BRAND_MARK_VIEW_BOX, WHEEL_PATH, WOOD, WOOD_LIGHT } =
	await import("../src/components/custom/layout/brand-mark-shape.ts");

const APP_NAVY = "#04122a"; // the dark app background, also the manifest background_color
const CREAM = "#fbf6ec"; // the icon tile behind the wood wheel
const CORNER = 96 / 512; // brand corner radius, as a share of the tile

// The ship's wheel with a compass arrow, the same shapes as BrandMark.
function markSvg(px, wood = WOOD) {
	const faces = ARROW_FACES.map(
		(face) => `<polygon points="${face.points}" fill="${face.fill}"/>`,
	).join("");

	return Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${BRAND_MARK_VIEW_BOX}"><path d="${WHEEL_PATH}" fill="${wood}" fill-rule="evenodd"/>${faces}</svg>`,
	);
}

function tileSvg(size, rounded) {
	const radius = rounded ? Math.round(size * CORNER) : 0;

	return Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${CREAM}"/></svg>`,
	);
}

async function iconTile(size, { rounded, markRatio }) {
	const mark = Math.round(size * markRatio);

	return sharp(tileSvg(size, rounded))
		.composite([
			{
				input: await sharp(markSvg(mark)).png().toBuffer(),
				left: Math.round((size - mark) / 2),
				top: Math.round((size - mark) / 2),
			},
		])
		.png();
}

// Favicons: the full wheel on a rounded cream tile, as SVG and as an ICO holding 16, 32 and 48 px PNGs.
function faviconSvg() {
	const mark = markSvg(28)
		.toString()
		.replace(/^<svg[^>]*>/, "")
		.replace(/<\/svg>$/, "");

	return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
<rect width="32" height="32" rx="6" fill="${CREAM}"/>
<svg x="2" y="2" width="28" height="28" viewBox="${BRAND_MARK_VIEW_BOX}">${mark}</svg>
</svg>
`;
}

function icoFromPngs(pngs) {
	const header = Buffer.alloc(6 + 16 * pngs.length);
	header.writeUInt16LE(1, 2);
	header.writeUInt16LE(pngs.length, 4);
	let offset = header.length;

	pngs.forEach(({ size, data }, index) => {
		const entry = 6 + 16 * index;
		header.writeUInt8(size, entry);
		header.writeUInt8(size, entry + 1);
		header.writeUInt16LE(1, entry + 4);
		header.writeUInt16LE(32, entry + 6);
		header.writeUInt32LE(data.length, entry + 8);
		header.writeUInt32LE(offset, entry + 12);
		offset += data.length;
	});

	return Buffer.concat([header, ...pngs.map(({ data }) => data)]);
}

// The bare wheel, for the share image source (scripts/og-image.html) and other artwork.
await writeFile(path.join(ROOT, "public/brand/mark.svg"), markSvg(512));

const favicon = faviconSvg();
await writeFile(path.join(ROOT, "public/favicon.svg"), favicon);
const faviconPngs = await Promise.all(
	[16, 32, 48].map(async (size) => ({
		size,
		data: await sharp(Buffer.from(favicon), { density: (72 * size) / 32 })
			.resize(size, size)
			.png()
			.toBuffer(),
	})),
);
await writeFile(
	path.join(ROOT, "public/favicon.ico"),
	icoFromPngs(faviconPngs),
);

const icons = path.join(ROOT, "public/brand/icons");
await mkdir(icons, { recursive: true });

// any: rounded, roomy; maskable: full bleed, the mark stays inside the 80% safe circle; apple: full bleed, iOS adds the squircle.
for (const size of [192, 512]) {
	await (await iconTile(size, { rounded: true, markRatio: 0.62 })).toFile(
		path.join(icons, `icon-${size}.png`),
	);
	await (await iconTile(size, { rounded: false, markRatio: 0.56 })).toFile(
		path.join(icons, `icon-maskable-${size}.png`),
	);
}
await (await iconTile(180, { rounded: false, markRatio: 0.62 })).toFile(
	path.join(icons, "apple-touch-icon-180.png"),
);

// iOS launch screens: the app navy the manifest uses, so the launch screen and the first frame match, with the lighter wheel in the middle.
const splash = path.join(ROOT, "public/splash");
await mkdir(splash, { recursive: true });
const devices = JSON.parse(
	await readFile(
		path.join(ROOT, "src/lib/pwa/ios-splash-screens.json"),
		"utf8",
	),
);

for (const device of devices) {
	const pxWidth = device.width * device.ratio;
	const pxHeight = device.height * device.ratio;
	const mark = Math.round(Math.min(pxWidth, pxHeight) * 0.3);

	await sharp({
		create: {
			width: pxWidth,
			height: pxHeight,
			channels: 4,
			background: APP_NAVY,
		},
	})
		.composite([
			{
				input: await sharp(markSvg(mark, WOOD_LIGHT)).png().toBuffer(),
				left: Math.round((pxWidth - mark) / 2),
				top: Math.round((pxHeight - mark) / 2),
			},
		])
		.png({ palette: true })
		.toFile(path.join(splash, `apple-splash-${pxWidth}-${pxHeight}.png`));
}

// Shortcut tiles: the same lucide icons as the navigation, wood on cream; a masked tile is full bleed, an unmasked one keeps the corner radius.
const shortcuts = path.join(ROOT, "public/brand/shortcuts");
await mkdir(shortcuts, { recursive: true });
const SHORTCUTS = {
	ucenje: "BookOpen",
	vjezba: "ListChecks",
	ispit: "ClipboardCheck",
};

for (const [id, iconName] of Object.entries(SHORTCUTS)) {
	const glyphPx = Math.round(192 * 0.66);
	const glyph = renderToStaticMarkup(
		createElement(lucide[iconName], {
			size: glyphPx,
			color: WOOD,
			strokeWidth: 2,
		}),
	);

	for (const [suffix, rounded] of [
		["", false],
		["-any", true],
	]) {
		await sharp(tileSvg(192, rounded))
			.composite([
				{
					input: await sharp(Buffer.from(glyph)).png().toBuffer(),
					left: Math.round((192 - glyphPx) / 2),
					top: Math.round((192 - glyphPx) / 2),
				},
			])
			.png()
			.toFile(path.join(shortcuts, `${id}${suffix}.png`));
	}
}

console.log("Generated favicons, icons, launch screens and shortcut tiles.");
