import { defineConfig } from 'vite';
import { copyFileSync } from 'fs';

// base './' => works on GitHub Pages under /<repo>/ and inside Capacitor
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2020',
    cssMinify: true,
    reportCompressedSize: false
  },
  plugins: [
    {
      name: 'copy-pwa-files',
      closeBundle() {
        for (const f of ['sw.js', 'manifest.webmanifest']) copyFileSync(f, 'dist/' + f);
      }
    }
  ]
});
