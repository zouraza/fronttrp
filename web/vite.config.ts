import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  appType: "spa",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 5180,
    strictPort: true,
    allowedHosts: ["fronttrp.onrender.com"],
    proxy: { "/api": "http://localhost:4000" },
  },
});
