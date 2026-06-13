import { defineConfig } from 'vite';
import webfontDownload from 'vite-plugin-webfont-dl';
import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  base: './',
  plugins: [
    webfontDownload(
      ['https://fonts.googleapis.com/css2?family=Nunito:ital@0;1&display=swap'],
      { assetsSubfolder: 'fonts' },
    ),
    sitemap({
      hostname: 'https://pmbfsa.github.io/animated-navigation/',
      outDir: 'docs',
    }),
  ],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
