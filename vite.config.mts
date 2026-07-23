import { defineConfig } from "vite";
import { redwood } from "rwsdk/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// Shared between `vite dev` and `vite preview` — Vite does NOT implicitly
// carry `server.allowedHosts` over to the `preview` command, so it must be
// set in both places (e.g. `pnpm preview` for self-hosted production runs
// behind a reverse proxy, such as the systemd-managed deploy in ansible/).
const allowedHosts = [
  "demos.vmware.gsslab.pnq2.redhat.com",
  ".ngrok-free.app",
  "livespark.181094.xyz",
  ".181094.xyz",
];

export default defineConfig({
  server: { allowedHosts },
  preview: { allowedHosts },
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
