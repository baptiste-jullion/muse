import { readFileSync } from "node:fs";

/** The version that runs and what it changes, for /api/health: from the first title of CHANGELOG.md, "## 1.4.0 - 2026-12-27". */
function readRelease() {
	const { version } = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };
	const [title = "", ...notes] = (readFileSync("CHANGELOG.md", "utf8").split(/^## /m)[1] ?? "").split("\n");
	if (title.split(" ")[0] !== version)
		throw new Error(`package.json is at ${version}, but CHANGELOG.md at "${title}"`);
	return { version, releaseNotes: notes.join("\n").trim() };
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2024-04-03",
	devtools: { enabled: true },
	runtimeConfig: { release: readRelease() },
	modules: ["@nuxtjs/tailwindcss", "@nuxtjs/google-fonts", "nuxt-marquee"],
	googleFonts: {
		families: {
			"DM Sans": true,
		},
		download: true,
	},
	css: ["~/assets/css/tailwind.css", "~/assets/css/lenis.css"],
	app: {
		head: {
	        title: "Muse",
	        htmlAttrs: {
		        lang: "fr",
		}
	    }
	},
});
