// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://laramo17.github.io",

  // Anglais sur /, français sur /fr/
  i18n: { defaultLocale: "en", locales: ["en", "fr"] },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
