import { defineConfig } from "vite";
import { elurJsKit } from "@elurjs/kit/vite";
import elurJsPlugin from "@elurjs/vite-plugin-elur";

export default defineConfig({
  resolve: {
    dedupe: ["@elurjs/core"],
  },
  plugins: [
    elurJsKit({
      appDir: "src/app",
      islandsDir: "src/islands",
      generatedEntry: ".elur/entry-client.ts",
      clientEntry: "/_elur/entry-client.js",
      lang: "es",
      interpolation: "off",
    }),
    elurJsPlugin(),
  ],
});
