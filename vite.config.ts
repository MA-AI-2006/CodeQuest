import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets, pyodide, and @yowasp/clang static runtimes into dist/
      // so root-relative URLs work in both Express production and Vercel static hosting.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const pyodideSrc = path.resolve(__dirname, 'node_modules/pyodide');
          const pyodideDest = path.resolve(distDir, 'pyodide');
          if (fs.existsSync(pyodideSrc)) {
            fs.cpSync(pyodideSrc, pyodideDest, {
              recursive: true,
              force: true,
              filter: (src) => !src.endsWith('.map'),
            });
          }

          const clangSrc = path.resolve(__dirname, 'node_modules/@yowasp/clang/gen');
          const clangDest = path.resolve(distDir, 'yowasp-clang');
          if (fs.existsSync(clangSrc)) {
            fs.cpSync(clangSrc, clangDest, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
