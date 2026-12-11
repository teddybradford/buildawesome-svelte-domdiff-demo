import path from "node:path";
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

const srcDir = path.resolve("src");

export default defineConfig({
  resolve: {
    alias: {
      "/src": srcDir,
      "/assets": srcDir,
    },
  },
  build: {
    rolldownOptions: {
      input: {
        counter: path.join(srcDir, "counter.js"),
      },
      preserveEntrySignatures: "allow-extension",
      output: {
        entryFileNames: "assets/[name].js",
        chunkFileNames: "assets/[name].js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
  plugins: [svelte()],
});
