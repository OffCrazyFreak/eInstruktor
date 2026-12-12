// Checks the course translations (src/content/voditelj-brodice/translations/<locale>/): every translated item has the structure of its Croatian original, and only its texts differ.
// `--update-hashes` records which Croatian text each translation was made from; a later Croatian change then shows up as stale.
// `--report` lists what is missing without failing; by default only a language that is live (ENABLED_LOCALES) must be complete.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import {
	LOCALES,
	loadModules,
	OWN_KEYS,
	ROOT,
	TEXT_KEYS,
} from "./lib-load-content.mjs";

// A translation that is the same as its Croatian text is only suspicious above this length.
const SAME_TEXT_LENGTH = 40;

// Lists that read the same in every language (wind names, the ITU alphabet, the coast radio call signs), so a copy is correct.
const SAME_ON_PURPOSE = new Set([
	"N tramontana, NE bura, E levanat, SE jugo.",
	"S oštro, SW lebić, W ponente, NW maestral.",
	"A Alfa, B Bravo, C Charlie, D Delta, E Echo ... Z Zulu.",
	"9AS Split radio, 9AR Rijeka radio, 9AD Dubrovnik radio",
]);

const updateHashes = process.argv.includes("--update-hashes");
const reportOnly = process.argv.includes("--report");

function liveLocales() {
	const source = readFileSync("src/lib/i18n/locales.ts", "utf8");
	const list = source.match(/ENABLED_LOCALES[^=]*=\s*\[([^\]]*)\]/)?.[1] ?? "";

	return LOCALES.filter((locale) => list.includes(`"${locale}"`));
}

function blank(value) {
	if (typeof value === "string") {
		return "";
	}

	return Array.isArray(value) ? value.map(blank) : value;
}

/** The item with every text emptied, so two items match when only their texts differ. */
function skeleton(value) {
	if (Array.isArray(value)) {
		return value.map(skeleton);
	}

	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !OWN_KEYS.has(key))
				.map(([key, inner]) => [
					key,
					TEXT_KEYS.has(key) ? blank(inner) : skeleton(inner),
				]),
		);
	}

	return value;
}

/** Only the texts of the item, in a stable order. */
function texts(value, found = []) {
	if (Array.isArray(value)) {
		for (const inner of value) {
			texts(inner, found);
		}
	} else if (value && typeof value === "object") {
		for (const [key, inner] of Object.entries(value)) {
			if (TEXT_KEYS.has(key)) {
				flat(inner, found);
			} else if (!OWN_KEYS.has(key)) {
				texts(inner, found);
			}
		}
	}

	return found;
}

function flat(value, found) {
	if (typeof value === "string") {
		found.push(value);
	} else if (Array.isArray(value)) {
		for (const inner of value) {
			flat(inner, found);
		}
	}
}

function hash(item) {
	return createHash("sha1")
		.update(JSON.stringify(texts(item)))
		.digest("hex")
		.slice(0, 12);
}

function sorted(value) {
	if (Array.isArray(value)) {
		return value.map(sorted);
	}

	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.keys(value)
				.sort()
				.map((key) => [key, sorted(value[key])]),
		);
	}

	return value;
}

// The order of an item's fields does not matter, only which fields it has and what the non-text ones hold.
function sameShape(first, second) {
	return (
		JSON.stringify(sorted(skeleton(first))) ===
		JSON.stringify(sorted(skeleton(second)))
	);
}

const ENTITIES = [
	{ name: "areas", key: (item) => item.slug },
	{ name: "lessons", key: (item) => item.slug },
	{ name: "questions", key: (item) => item.id },
	{ name: "studyCards", key: (item) => item.id },
	{ name: "glossary", key: (item) => item.id },
	{ name: "recurringTopics", key: (item) => item.id },
	{ name: "examOffices", key: (item) => item.id },
];

const modules = await loadModules();
const live = liveLocales();
let failed = false;

for (const locale of LOCALES) {
	const translation = modules[locale];
	const hashPath = `${ROOT}/translations/${locale}/source-hashes.json`;
	let recorded = {};

	try {
		recorded = JSON.parse(readFileSync(hashPath, "utf8"));
	} catch {
		recorded = {};
	}

	const next = {};
	const problems = [];
	const pending = [];
	const sameAsCroatian = [];
	let done = 0;
	let total = 0;

	for (const { name, key } of ENTITIES) {
		const original = new Map(
			modules.base[name].map((item) => [key(item), item]),
		);
		const translated = new Map(
			translation[name].map((item) => [key(item), item]),
		);

		total += original.size;

		for (const id of translated.keys()) {
			if (!original.has(id)) {
				problems.push(`${name}/${id}: has no Croatian original`);
			}
		}

		for (const [id, item] of original) {
			const copy = translated.get(id);

			if (!copy) {
				pending.push(`${name}/${id}`);
				continue;
			}

			done += 1;

			if (!sameShape(item, copy)) {
				problems.push(
					`${name}/${id}: structure differs from the Croatian original`,
				);
			}

			const source = texts(item);
			const target = texts(copy);

			for (let index = 0; index < source.length; index += 1) {
				const text = source[index];

				if (
					text.length >= SAME_TEXT_LENGTH &&
					text === target[index] &&
					!SAME_ON_PURPOSE.has(text)
				) {
					sameAsCroatian.push(`${name}/${id}`);
					if (process.argv.includes("--show-same")) {
						console.log(`  same: ${name}/${id}: ${text.slice(0, 120)}`);
					}
					break;
				}
			}

			const current = hash(item);

			next[`${name}/${id}`] = current;

			if (!updateHashes && recorded[`${name}/${id}`] !== current) {
				problems.push(
					recorded[`${name}/${id}`]
						? `${name}/${id}: the Croatian text changed after it was translated`
						: `${name}/${id}: no recorded source hash (run with --update-hashes)`,
				);
			}
		}
	}

	if (
		!translation.subjectLabels ||
		Object.keys(translation.subjectLabels).length !==
			Object.keys(modules.base.subjectLabels).length
	) {
		problems.push("subjectLabels: keys differ from Croatian");
	}

	if (updateHashes) {
		writeFileSync(hashPath, `${JSON.stringify(next, null, "\t")}\n`);
	}

	const isLive = live.includes(locale);
	const missing = pending.length;

	console.log(
		`${locale}: ${done} of ${total} items translated${isLive ? " (live)" : ""}`,
	);

	if (sameAsCroatian.length > 0) {
		console.log(
			`  ${sameAsCroatian.length} items still contain Croatian text of 40 characters or more, for example ${sameAsCroatian.slice(0, 3).join(", ")}`,
		);
	}

	if (problems.length > 0) {
		failed = true;
		console.error(`  ${problems.length} problems:`);

		for (const problem of problems.slice(0, 30)) {
			console.error(`    ${problem}`);
		}
	}

	if (missing > 0 && isLive && !reportOnly) {
		failed = true;
		console.error(
			`  ${missing} items are missing, for example ${pending.slice(0, 5).join(", ")}`,
		);
	}
}

if (failed && !reportOnly) {
	process.exit(1);
}
