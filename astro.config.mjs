// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.versoristock.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
