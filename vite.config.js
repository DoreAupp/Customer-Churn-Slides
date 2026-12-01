import { defineConfig } from "vite";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const resolveOptional = (pkg, fallback) => {
  try {
    return require.resolve(pkg);
  } catch {
    return path.resolve("src/components", fallback);
  }
};
export default defineConfig({
  base: "/Customer-Churn-Slides/",
  build: {
    modulePreload: false,
    rollupOptions: { output: { format: "iife", inlineDynamicImports: true } },
  },
  resolve: {
    alias: {
      "deck-icons": resolveOptional("lucide-react", "OfflineIcons.jsx"),
      "deck-transition": resolveOptional("framer-motion", "OfflineMotion.jsx"),
    },
  },
  plugins: [
    {
      name: "portable-static-entry",
      apply: "build",
      transformIndexHtml: {
        order: "post",
        handler(html) {
          return html
            .replace('<script type="module" crossorigin', "<script defer")
            .replace('rel="stylesheet" crossorigin', 'rel="stylesheet"');
        },
      },
    },
    {
      name: "deck-local-fonts",
      resolveId(id) {
        if (id === "deck-fonts") return "\0deck-fonts";
      },
      load(id) {
        if (id !== "\0deck-fonts") return;
        try {
          const fonts = [
            "@fontsource/inter/latin-400.css",
            "@fontsource/inter/latin-600.css",
            "@fontsource/poppins/latin-600.css",
            "@fontsource/poppins/latin-700.css",
          ];
          return fonts
            .map((f) => "import " + JSON.stringify(require.resolve(f)))
            .join("\n");
        } catch {
          return "";
        }
      },
    },
  ],
});
