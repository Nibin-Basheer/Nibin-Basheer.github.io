// Finalises the production build for GitHub Pages.
//
// Replaces deploy-time tokens in the built HTML:
//   __SITE_URL__     absolute site URL (canonical / Open Graph). Tags are removed if unset.
//   __GITHUB_USER__  GitHub username shown on the site. Left empty if unset (GitHub links hidden).
//   __BASE_PATH__    path prefix for 404.html ('' for https://<user>.github.io/).
//
// Environment variables (set automatically by .github/workflows/deploy.yml):
//   SITE_URL=https://<user>.github.io   GITHUB_USER=<user>   BASE_PATH=/<repo> (project sites only)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const outDir = join(process.cwd(), 'dist', 'nibin-portfolio', 'browser');
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
const githubUser = (process.env.GITHUB_USER ?? '').trim();
const basePath = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');

function patch(file, fn) {
  const path = join(outDir, file);
  if (!existsSync(path)) throw new Error(`Missing build output: ${path}`);
  writeFileSync(path, fn(readFileSync(path, 'utf8')));
  console.log(`postbuild: patched ${file}`);
}

patch('index.html', (html) => {
  html = siteUrl
    ? html.replaceAll('__SITE_URL__', siteUrl)
    : html.replace(/<[^>]*__SITE_URL__[^>]*>\s*/g, ''); // no URL known: drop tags that need one
  return html.replaceAll('__GITHUB_USER__', githubUser);
});

patch('404.html', (html) => html.replaceAll('__BASE_PATH__', basePath));

console.log(`postbuild: site=${siteUrl || '(none)'} github=${githubUser || '(none)'} base=${basePath || '/'}`);
