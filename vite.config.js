import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        adim: resolve(__dirname, "adim.html"),
        test: resolve(__dirname, "test.html"),
        kelimeler: resolve(__dirname, "kelimeler.html"),
        gramer: resolve(__dirname, "gramer.html"),
        kaynaklar: resolve(__dirname, "kaynaklar.html")
      }
    }
  }
});
