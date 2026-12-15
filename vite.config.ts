import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  base: "/vorlage-01-stone-house/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        impressum: fileURLToPath(new URL("./impressum.html", import.meta.url)),
        datenschutz: fileURLToPath(new URL("./datenschutz.html", import.meta.url)),
      },
    },
  },
});
