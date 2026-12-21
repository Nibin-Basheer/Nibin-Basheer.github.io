import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * GitHub Pages configuration
 * - BASE_PATH: "/" for https://USERNAME.github.io/ (user site, the default)
 *              "/portfolio/" for https://USERNAME.github.io/portfolio/ (project site)
 * - SITE_URL:  absolute URL of the deployed site, used for canonical / Open Graph tags.
 * The GitHub Actions workflow sets both automatically from the repository.
 */
const DEFAULT_SITE_URL = 'https://nibin-basheer.github.io/';

const withSlashes = (p: string) => `/${p.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const base = withSlashes(process.env.BASE_PATH ?? '/');
const siteUrl = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(/\/?$/, '/');

function pagesPlugin(): Plugin {
  return {
    name: 'github-pages',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      // GitHub Pages serves 404.html for unknown paths: send visitors home.
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page not found | Nibin Basheer</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="4;url=${base}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#080b12;color:#f8fafc;font-family:system-ui,sans-serif;text-align:center}
p{color:#94a3b8}a{color:#38bdf8}</style></head>
<body><main><h1>404</h1><p>This page does not exist. Taking you to the <a href="${base}">portfolio home</a>…</p></main></body></html>`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc></url></urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), pagesPlugin()],
  build: {
    target: 'es2022',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) return 'motion';
          if (id.includes('node_modules/react')) return 'react';
        },
      },
    },
  },
});
