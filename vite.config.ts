import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "/jesus-events/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      // Only registers the service worker: a new version is used on the next visit,
      // so the page never reloads while someone is typing.
      injectRegister: "script-defer",
      workbox: { skipWaiting: true, clientsClaim: true },
      includeAssets: ["favicon.svg", "favicon.ico", "apple-touch-icon-180x180.png"],
      manifest: {
        name: "Jesus Events 2027",
        short_name: "Jesus Events",
        description: "A year of guided reading through the events of Jesus' life",
        theme_color: "#1f4e5f",
        background_color: "#faf7f0",
        display: "standalone",
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
  test: { include: ["src/**/*.test.ts"] },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
});
