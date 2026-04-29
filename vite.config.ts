import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@core": path.resolve(__dirname, "./src/core"),
      "@entities": path.resolve(__dirname, "./src/entities"),
      "@config": path.resolve(__dirname, "./src/config"),
      "@shaders": path.resolve(__dirname, "./src/shaders"),
    },
  },
});
