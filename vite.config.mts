import { defineConfig } from "vite";
import { redwood } from "rwsdk/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  server: {
    allowedHosts: ["demos.vmware.gsslab.pnq2.redhat.com"],
  },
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
