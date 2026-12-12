import netlify from "@netlify/vite-plugin-tanstack-start";
import babel from "@rolldown/plugin-babel";
import { sentryTanstackStart } from "@sentry/tanstackstart-react/vite";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { type ManifestOptions, VitePWA } from "vite-plugin-pwa";
import {
	DEFAULT_LOCALE,
	ENABLED_LOCALES,
	LOCALES,
	type Locale,
	withLocale,
} from "./src/lib/i18n/locales";

// The manifest of the default language; the others are written from it by `localizedManifests`.
const BASE_MANIFEST = {
	name: "Kormilo: priprema za ispit za voditelja brodice",
	short_name: "Kormilo",
	description:
		"Besplatna priprema za ispit za voditelja brodice A i B kategorije: lekcije, vježba, probni ispit i usmeni ispit.",
	id: "/",
	start_url: "/pocetna",
	scope: "/",
	display: "standalone",
	lang: "hr",
	dir: "ltr",
	// The dark app navy shows on Chrome's splash and the title bar; the iOS launch screens are generated with the same colour.
	background_color: "#04122a",
	theme_color: "#04122a",
	categories: ["education"],
	icons: [
		{
			src: "/brand/icons/icon-192.png",
			sizes: "192x192",
			type: "image/png",
			purpose: "any",
		},
		{
			src: "/brand/icons/icon-512.png",
			sizes: "512x512",
			type: "image/png",
			purpose: "any",
		},
		{
			src: "/brand/icons/icon-maskable-192.png",
			sizes: "192x192",
			type: "image/png",
			purpose: "maskable",
		},
		{
			src: "/brand/icons/icon-maskable-512.png",
			sizes: "512x512",
			type: "image/png",
			purpose: "maskable",
		},
	],
	screenshots: [
		{
			src: "/screenshots/screenshot-narrow.png",
			sizes: "390x844",
			type: "image/png",
			form_factor: "narrow",
			label: "Lekcije na mobitelu",
		},
		{
			src: "/screenshots/screenshot-wide.png",
			sizes: "1920x1080",
			type: "image/png",
			form_factor: "wide",
			label: "Lekcije na računalu",
		},
	],
	shortcuts: [
		{
			name: "Učenje",
			short_name: "Učenje",
			description: "Lekcije po područjima",
			url: "/ucenje",
			icons: [
				{
					src: "/brand/shortcuts/ucenje.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "maskable",
				},
				{
					src: "/brand/shortcuts/ucenje-any.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "any",
				},
			],
		},
		{
			name: "Vježba",
			short_name: "Vježba",
			description: "Pitanja i usmeni ispit",
			url: "/vjezba",
			icons: [
				{
					src: "/brand/shortcuts/vjezba.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "maskable",
				},
				{
					src: "/brand/shortcuts/vjezba-any.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "any",
				},
			],
		},
		{
			name: "Ispit",
			short_name: "Ispit",
			description: "Probni ispit",
			url: "/ispit",
			icons: [
				{
					src: "/brand/shortcuts/ispit.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "maskable",
				},
				{
					src: "/brand/shortcuts/ispit-any.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "any",
				},
			],
		},
	],
	// Keeps the shortcut's url in an open window instead of opening a second one.
	launch_handler: { client_mode: "navigate-existing" },
} satisfies Partial<ManifestOptions>;

// The texts of the manifest in the other languages. An installed app reads its name, description and shortcuts from the manifest, so each language links its own; they share `id` and `scope`, so the browser sees one app.
const MANIFEST_TEXTS: Record<
	Exclude<Locale, typeof DEFAULT_LOCALE>,
	{
		name: string;
		description: string;
		screenshots: [string, string];
		shortcuts: [string, string][];
	}
> = {
	en: {
		name: "Kormilo: preparation for the boat skipper exam",
		description:
			"Free preparation for the boat skipper exam, categories A and B: lessons, practice, mock exam and oral exam.",
		screenshots: ["Lessons on a phone", "Lessons on a computer"],
		shortcuts: [
			["Learn", "Lessons by area"],
			["Practice", "Questions and the oral exam"],
			["Exam", "Mock exam"],
		],
	},
	de: {
		name: "Kormilo: Vorbereitung auf die Skipper-Prüfung",
		description:
			"Kostenlose Vorbereitung auf die Skipper-Prüfung der Kategorien A und B: Lektionen, Übungen, Probeprüfung und mündliche Prüfung.",
		screenshots: ["Lektionen auf dem Handy", "Lektionen am Computer"],
		shortcuts: [
			["Lernen", "Lektionen nach Bereichen"],
			["Üben", "Fragen und mündliche Prüfung"],
			["Prüfung", "Probeprüfung"],
		],
	},
	it: {
		name: "Kormilo: preparazione all'esame da skipper",
		description:
			"Preparazione gratuita all'esame da skipper (voditelj brodice), categorie A e B: lezioni, esercizi, simulazione d'esame ed esame orale.",
		screenshots: ["Lezioni sul telefono", "Lezioni sul computer"],
		shortcuts: [
			["Impara", "Lezioni per argomento"],
			["Esercitati", "Domande ed esame orale"],
			["Esame", "Simulazione d'esame"],
		],
	},
};

function localizedManifest(locale: Exclude<Locale, typeof DEFAULT_LOCALE>) {
	const texts = MANIFEST_TEXTS[locale];

	return {
		...BASE_MANIFEST,
		name: texts.name,
		description: texts.description,
		lang: locale,
		start_url: withLocale(BASE_MANIFEST.start_url, locale),
		screenshots: BASE_MANIFEST.screenshots.map((screenshot, index) => ({
			...screenshot,
			label: texts.screenshots[index] ?? screenshot.label,
		})),
		shortcuts: BASE_MANIFEST.shortcuts.map((shortcut, index) => ({
			...shortcut,
			name: texts.shortcuts[index]?.[0] ?? shortcut.name,
			short_name: texts.shortcuts[index]?.[0] ?? shortcut.short_name,
			description: texts.shortcuts[index]?.[1] ?? shortcut.description,
			url: withLocale(shortcut.url, locale),
		})),
	};
}

// One manifest file per enabled language besides Croatian, which keeps `manifest.webmanifest`.
function localizedManifests(): Plugin {
	return {
		name: "localized-manifests",
		apply: "build",
		applyToEnvironment: (environment) => environment.name === "client",
		generateBundle() {
			for (const locale of ENABLED_LOCALES) {
				if (locale === DEFAULT_LOCALE) {
					continue;
				}

				this.emitFile({
					type: "asset",
					fileName: `manifest-${locale}.webmanifest`,
					source: JSON.stringify(localizedManifest(locale)),
				});
			}
		},
	};
}

// The plugin finds the output folder from the last config it saw, which is the server build here, and so skips the worker; this builds it after the client build instead.
const pwaPlugins = VitePWA({
	strategies: "injectManifest",
	srcDir: "src/sw",
	filename: "sw.ts",
	outDir: "dist/client",
	// A deploy waits for the reload the app offers; the app registers the worker itself.
	registerType: "prompt",
	injectRegister: false,
	// The app is rendered on the server, so there is no index.html to precache; the offline page is fetched when the worker installs.
	injectManifest: {
		globPatterns: ["assets/**/*.{js,css,woff2}", "favicon.*"],
		// Croatian is precached; the chunks of every other language (messages, area names, course) are kept by the worker the first time a visitor loads them.
		globIgnores: LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).flatMap(
			(locale) => [
				`assets/messages-${locale}-*`,
				`assets/content-${locale}-*`,
				`assets/areas-${locale}-*`,
			],
		),
		additionalManifestEntries: [
			// The offline page of every language, so each visitor gets theirs.
			...ENABLED_LOCALES.map((locale) => ({
				url: withLocale("/offline", locale),
				revision: Date.now().toString(),
			})),
		],
	},
	manifest: BASE_MANIFEST,
	devOptions: { enabled: false },
});
const pwaApi = pwaPlugins.find((plugin) => plugin.api)?.api;

function buildServiceWorker(): Plugin {
	return {
		name: "build-service-worker",
		apply: "build",
		applyToEnvironment: (environment) => environment.name === "client",
		closeBundle: {
			sequential: true,
			order: "post",
			async handler() {
				await pwaApi?.generateSW();
			},
		},
	};
}

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	build: {
		rolldownOptions: {
			output: {
				// All files of one language become one chunk with a predictable name, which the service worker uses to leave the other languages out of its precache.
				advancedChunks: {
					groups: [
						// The area names are small and every page needs them; the rest of a language's course is one larger chunk that only the app screens load.
						{
							test: /voditelj-brodice\/translations\/\w+\/areas\.ts/,
							name: (moduleId) => {
								const locale = moduleId.match(/translations\/(\w+)\//)?.[1];

								return locale ? `areas-${locale}` : null;
							},
						},
						{
							test: /voditelj-brodice\/translations\/\w+\//,
							name: (moduleId) => {
								const locale = moduleId.match(/translations\/(\w+)\//)?.[1];

								return locale ? `content-${locale}` : null;
							},
						},
						{
							test: /src\/messages\//,
							name: (moduleId) => {
								const locale = moduleId.match(/src\/messages\/([\w-]+)\//)?.[1];

								return locale ? `messages-${locale}` : null;
							},
						},
					],
				},
			},
		},
	},
	plugins: [
		devtools(),
		// Netlify's Deno emulator passes a flag newer Deno rejects (netlify/primitives PR 790); we have no edge functions.
		netlify({ dev: { edgeFunctions: { enabled: false } } }),
		tailwindcss(),
		tanstackStart(),
		viteReact(),
		babel({ presets: [reactCompilerPreset()] }),
		...pwaPlugins,
		localizedManifests(),
		buildServiceWorker(),
		// Uploads source maps so production errors show real file names and lines; it skips the upload without a token. It must be the last plugin.
		sentryTanstackStart({
			org: "learning-apps-ry",
			project: "kormilo",
			authToken: process.env.SENTRY_AUTH_TOKEN,
			telemetry: false,
			// A failed upload only warns; Sentry must never stop a deploy.
			errorHandler: (error) => console.warn(error),
		}),
	],
});

export default config;
