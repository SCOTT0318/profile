import { cp } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const pages = ['index.html', 'gallery.html'];
const runtimeDirectories = ['assets/script', 'data', 'images', 'videos'];

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: pages.map(page => resolve(root, page)),
    },
  },
  plugins: [
    {
      name: 'copy-runtime-assets',
      apply: 'build',
      async writeBundle({ dir }) {
        // The classic scripts and JSON use the original paths at runtime.
        await Promise.all(runtimeDirectories.map(directory =>
          cp(resolve(root, directory), resolve(root, dir, directory), {
            recursive: true,
            filter: source => basename(source) !== '.DS_Store',
          })
        ));
      },
    },
  ],
});
