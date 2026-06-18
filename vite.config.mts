import { defineConfig } from "vite";
import { redwood } from "rwsdk/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [
    cloudflare({
      viteEnvironment: { name: "worker" },
    }),
    redwood(),
  ],
  environments: {
    ssr: {
      optimizeDeps: {
        include: ["qrcode.react", "rwsdk/use-synced-state/client"],
      },
    },
  },
});
