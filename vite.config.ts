import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 4096,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              const normalized = id.replace(/\\/g, '/');
              if (
                normalized.includes('node_modules/react/') ||
                normalized.includes('node_modules/react-dom/') ||
                normalized.includes('node_modules/scheduler/')
              ) {
                return 'react-vendor';
              }
              return undefined;
            },
          },
        },
  },
}));
