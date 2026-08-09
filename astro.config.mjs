import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://raw.example',
  build: { format: 'directory' },
});
