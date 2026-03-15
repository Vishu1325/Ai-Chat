import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    server: {
      // Lets the React dev server talk to your Express + Socket.IO server.
      proxy: {
        "/socket.io": {
          target: "http://localhost:3000",
          ws: true,
        },
        "/health": "http://localhost:3000",
      },
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
  };
});

