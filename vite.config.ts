import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        legacy: resolve(__dirname, "index.html"),
        reactPreview: resolve(__dirname, "react.html")
      }
    }
  }
});
