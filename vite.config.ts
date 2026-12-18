import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Base de despliegue: "/" en local; "/soma-med/" en GitHub Pages (BASE_PATH).
  base: process.env.BASE_PATH || "/",
  // Puerto 5199 por defecto para no chocar con otros proyectos locales (5173).
  server: { port: 5199, strictPort: false },
  build: {
    // El banco de contenido (520 preguntas, 25 unidades, 370 láminas) cabe en un
    // solo chunk de ~1.7 MB (~450 KB gzip): es una app local, no hace falta dividirlo.
    chunkSizeWarningLimit: 2200,
  },
});
