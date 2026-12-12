// Fails when interface text is written into the code instead of src/messages: JSX text, text attributes and string literals with Croatian letters.
// `node scripts/check-i18n.mjs --list [folder]` prints every hit; the plain run prints counts per folder and exits 1 when there are any.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const SKIPPED = [
	"src/components/custom/devtools",
	"src/components/ui",
	"src/content",
	"src/messages",
	"src/routeTree.gen.ts",
];
const TEXT_ATTRIBUTES = new Set([
	"aria-label",
	"aria-description",
	"aria-roledescription",
	"alt",
	"title",
	"placeholder",
	"label",
	"description",
]);
const LETTERS = /\p{L}{2,}/u;
const CROATIAN_LETTER = /[čćžšđČĆŽŠĐ]/;
const PLAIN_WORDS = /^[\p{L}.,;:!?()'"„“”–-]+$/u;
// Names, symbols and HTML tokens that are the same in every language.
const NAMES = new Set([
	"Kormilo",
	"rmilo",
	"Jakov",
	"Jakovac",
	"LinkedIn",
	"GitHub",
	"Tanstack",
	"Router",
	"Query",
	"noopener",
	"noreferrer",
	"noindex",
	"nofollow",
]);
function onlyNames(text) {
	return text
		.split(/[\s,©]+/)
		.filter(Boolean)
		.every((word) => NAMES.has(word) || !LETTERS.test(word));
}

const listing = process.argv.includes("--list");
const scope =
	process.argv.slice(2).find((arg) => !arg.startsWith("--")) ?? "src";

function sourceFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);

		if (
			SKIPPED.some(
				(skipped) => path === skipped || path.startsWith(`${skipped}/`),
			)
		) {
			return [];
		}

		if (entry.isDirectory()) {
			return sourceFiles(path);
		}

		return /\.tsx?$/.test(entry.name) && !entry.name.endsWith(".d.ts")
			? [path]
			: [];
	});
}

// Two or more plain words in a literal read as a sentence; class lists have hyphens and digits, and ids have no spaces.
function looksLikeSentence(text) {
	const words = text.trim().split(/\s+/);

	return (
		words.length >= 2 &&
		words.every((word) => PLAIN_WORDS.test(word) && !/-[a-z]/.test(word)) &&
		words.some((word) => word.length >= 4)
	);
}

function textOf(node) {
	return node.getText().replace(/\s+/g, " ").slice(0, 70);
}

function hitsIn(file) {
	const source = ts.createSourceFile(
		file,
		readFileSync(file, "utf8"),
		ts.ScriptTarget.Latest,
		true,
		file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
	);
	const hits = [];

	function add(node, kind) {
		const { line } = source.getLineAndCharacterOfPosition(node.getStart());
		hits.push({ file, line: line + 1, kind, text: textOf(node) });
	}

	// Messages for developers, never shown to a learner: thrown errors and log calls.
	function isDeveloperMessage(node) {
		for (let parent = node.parent; parent; parent = parent.parent) {
			if (ts.isThrowStatement(parent)) {
				return true;
			}

			if (
				ts.isNewExpression(parent) &&
				/Error$/.test(parent.expression.getText())
			) {
				return true;
			}

			if (
				ts.isCallExpression(parent) &&
				/^(console\.|super$)/.test(parent.expression.getText())
			) {
				return true;
			}
		}

		return false;
	}

	function inImportOrClass(node) {
		for (let parent = node.parent; parent; parent = parent.parent) {
			if (ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent)) {
				return true;
			}

			if (ts.isJsxAttribute(parent) && parent.name.getText() === "className") {
				return true;
			}
		}

		return false;
	}

	function visit(node) {
		if (ts.isJsxText(node)) {
			const text = node.getText();

			if (LETTERS.test(text) && !onlyNames(text)) {
				add(node, "jsx-text");
			}
		} else if (
			ts.isJsxAttribute(node) &&
			TEXT_ATTRIBUTES.has(node.name.getText())
		) {
			const value = node.initializer;
			const literal =
				value && ts.isJsxExpression(value) ? value.expression : value;

			if (
				literal &&
				(ts.isStringLiteral(literal) ||
					ts.isNoSubstitutionTemplateLiteral(literal) ||
					ts.isTemplateExpression(literal)) &&
				LETTERS.test(literal.getText()) &&
				!onlyNames(literal.getText().replace(/["'`{}]/g, ""))
			) {
				add(node, "attribute");
			}
		} else if (
			(ts.isStringLiteral(node) ||
				ts.isNoSubstitutionTemplateLiteral(node) ||
				ts.isTemplateHead(node)) &&
			(CROATIAN_LETTER.test(node.text) || looksLikeSentence(node.text)) &&
			!onlyNames(node.text) &&
			!isDeveloperMessage(node) &&
			!inImportOrClass(node) &&
			!/i18n-ignore/.test(
				source.text.split("\n")[
					source.getLineAndCharacterOfPosition(node.getStart()).line
				],
			)
		) {
			add(node, "croatian-literal");
		}

		ts.forEachChild(node, visit);
	}

	visit(source);

	return hits;
}

const hits = sourceFiles(scope).flatMap(hitsIn);

if (listing) {
	for (const hit of hits) {
		console.log(`${hit.file}:${hit.line}  ${hit.kind}  ${hit.text}`);
	}
}

const perFolder = new Map();
for (const hit of hits) {
	const folder = hit.file.split("/").slice(0, 4).join("/");
	perFolder.set(folder, (perFolder.get(folder) ?? 0) + 1);
}

if (hits.length > 0) {
	console.error(
		`${hits.length} interface texts are written into the code, move them to src/messages:\n${[
			...perFolder,
		]
			.sort((a, b) => b[1] - a[1])
			.map(([folder, count]) => `${String(count).padStart(5)}  ${folder}`)
			.join("\n")}`,
	);
	process.exit(1);
}
