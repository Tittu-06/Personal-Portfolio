import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // Suppress the large chunk warning — Three.js is inherently large
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate Three.js / R3F from app logic
          'three-core': ['three'],
          'r3f-core': ['@react-three/fiber', '@react-three/drei'],
          // Separate React core
          'react-vendor': ['react', 'react-dom'],
          // Separate animation libraries
          'animation-vendor': ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
