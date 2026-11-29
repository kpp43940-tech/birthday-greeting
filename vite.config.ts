import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    ssr: {
      external: ["@cloudbase/js-sdk"],
    },
  },

  nitro: {
    preset: "node-server",
  },

  tanstackStart: {
    server: { entry: "server" },
  },
});