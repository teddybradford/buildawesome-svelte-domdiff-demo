import { defineConfig } from "@awesome.me/buildawesome";
import VitePlugin from "@11ty/eleventy-plugin-vite";
import viteConfig from "./vite.config.js";

export default defineConfig((config) => {
  config.setInputDirectory("src");
  config.setOutputDirectory("dist");

  config.setServerOptions({
    headers: { "Cache-Control": "no-store" },
  });

  config.addPlugin(VitePlugin, {
    serverOptions: { domDiff: true },
    viteOptions: viteConfig,
  });
});
