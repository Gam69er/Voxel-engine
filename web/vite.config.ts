import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Critical: resolves .wasm & textures relative to the CDN script URL
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0, // Keep .wasm external so instantiateStreaming works
    rollupOptions: {
      output: {
        // Stable entry filename so Sololearn's <script> tag stays clean
        entryFileNames: 'assets/game.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
});
