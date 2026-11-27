import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { env } from "node:process";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    target: env.API_PROXY_TARGET ?? "http://localhost:3000",
    server: { proxy: { "/api": "http://localhost:3000" } },
});
