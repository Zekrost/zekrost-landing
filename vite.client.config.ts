import { defineConfig } from "vite";
import elurJsPlugin from "@elurjs/vite-plugin-elur";

export default defineConfig({
  resolve: {
    dedupe: ["@elurjs/core"],
  },
  publicDir: false,
  plugins: [elurJsPlugin()],
  build: {
    outDir: "dist/_elur",
    emptyOutDir: true,
    rollupOptions: {
      input: ".elur/entry-client.ts",
      output: {
        entryFileNames: "entry-client.[hash].js",
        format: "es",
      },
    },
  },
});
