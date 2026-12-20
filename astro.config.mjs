import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import remarkDocumentLinks from "./src/lib/document-links.mjs";
import { guideBase, nodeDocumentUrl, semaphoreComponentUrl } from "./src/lib/urls.mjs";

export default defineConfig({
  base: guideBase,
  output: "static",
  build: { assets: "_docs" },
  markdown: {
    remarkPlugins: [[remarkDocumentLinks, [
      { prefix: "/src/content/integrations/asterism/nodes/", href: nodeDocumentUrl },
      { prefix: "/src/content/integrations/semaphore/components/", href: semaphoreComponentUrl },
    ]]],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
