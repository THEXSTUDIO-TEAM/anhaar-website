import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

// Directories that are never page routes.
const SKIP = new Set([
  '.git',
  '.github',
  'assets',
  'components',
  'dist',
  'fonts',
  'lib',
  'node_modules',
  'public',
  'scripts',
  'src',
  'styles',
  'website',
]);

// Each generated <slug>/index.html becomes its own Rollup entry.
const pageEntries = Object.fromEntries(
  readdirSync(root)
    .filter((name) => !SKIP.has(name) && statSync(`${root}/${name}`).isDirectory())
    .filter((name) => existsSync(`${root}/${name}/index.html`))
    .map((name) => [name, `${root}/${name}/index.html`]),
);

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'preserve-original-gallery-assets',
      closeBundle() {
        cpSync(`${root}/assets`, `${root}/dist/assets`, { recursive: true });
        cpSync(`${root}/fonts`, `${root}/dist/fonts`, { recursive: true });
      },
    },
  ],
  resolve: {
    alias: { '@': root },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: `${root}/index.html`,
        ...pageEntries,
      },
    },
  },
});
