import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

import { SITE_URL } from "./src/lib/site";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Keep the custom SSR entry: it renders the branded error page while the
      // routes are prerendered instead of letting h3 swallow the error.
      server: { entry: "server" },
      // GitHub Pages serves static files only, so every route is rendered to
      // HTML at build time. Output: dist/client
      prerender: { enabled: true },
      sitemap: { enabled: true, host: SITE_URL },
    }),
    viteReact(),
  ],
});
