// Bundles the Croatian course and its translations with vite and imports the result, so a script can read the TypeScript content.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build } from "vite";

export const ROOT = resolve("src/content/voditelj-brodice");
export const LOCALES = ["en", "de", "it"];

export async function loadModules() {
	const dir = mkdtempSync(join(tmpdir(), "content-i18n-"));
	const entry = join(dir, "entry.ts");

	writeFileSync(
		entry,
		[
			`export { default as base } from ${JSON.stringify(`${ROOT}/index.ts`)};`,
			...LOCALES.map(
				(locale) =>
					`export { default as ${locale} } from ${JSON.stringify(`${ROOT}/translations/${locale}/index.ts`)};`,
			),
		].join("\n"),
	);

	try {
		const output = await build({
			configFile: false,
			logLevel: "silent",
			resolve: { alias: { "@": resolve("src") } },
			build: {
				write: false,
				ssr: entry,
				rollupOptions: { output: { format: "es" } },
			},
		});
		const chunks = Array.isArray(output)
			? output.flatMap((o) => o.output)
			: output.output;
		const code = chunks.find(
			(chunk) => chunk.type === "chunk" && chunk.isEntry,
		).code;

		return await import(
			`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
		);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

// Keys whose values are texts a translator changes; the check and the review packs both read exactly these.
export const TEXT_KEYS = new Set([
	"title",
	"summary",
	"markdown",
	"caption",
	"columns",
	"rows",
	"items",
	"cheatSheet",
	"prompt",
	"text",
	"explanation",
	"ruleRef",
	"answer",
	"correction",
	"ref",
	"when",
	"name",
	"term",
	"definition",
]);

// Texts that belong to one language alone (other names of a glossary term), so their number may differ from the Croatian.
export const OWN_KEYS = new Set(["aka"]);
