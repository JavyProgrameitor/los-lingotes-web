
// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { AstroPWAIntegration } from "@vite-pwa/astro";

// https://astro.build/config
export default defineConfig({
  trailingSlash: "always",
  site: "https://loslingotes.es",
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap(),

    AstroPWAIntegration({
      registerType: "autoUpdate",

      manifest: {
        id: "/",
        name: "Comparsa Los Lingotes",
        short_name: "Los Lingotes",
        description:
          "Aplicación oficial de la Comparsa Los Lingotes de Talavera la Real. Carnaval, actualidad, eventos, fotografías e historia.",

        lang: "es",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "any",

        theme_color: "#120609",
        background_color: "#120609",

        categories: ["entertainment", "lifestyle", "social"],

        icons: [
          {
            src: "/icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/pwa-maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },

      generateSW: {
        globPatterns: [
          "**/*.{js,css,html,woff2}",
          "icons/*.png",
          "apple-touch-icon.png",
        ],

        globIgnores: [
          "**/draco/**",
          "**/models/**",
          "**/video/**",
          "**/videos/**",
          "**/audio/**",
          "**/*.map",
        ],

        navigateFallback: null,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
