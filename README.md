# Nibin Basheer E: Developer Portfolio

Personal portfolio of **Nibin Basheer E**, Full Stack Developer (Angular · ASP.NET Core · SQL Server).

Built with **Angular 20** (standalone components, signals, zoneless change detection) and component-level SCSS.
It has no UI library or runtime dependencies beyond Angular itself, and the initial download is about 52 kB compressed.

## Features

- Sections: Hero, About, Technical Skills, Experience timeline, Key Projects, Education, Contact
- Responsive from 320 px phones to wide desktops, with an accessible mobile menu (Esc to close, focus return)
- Smooth scrolling with active-section highlighting in the navigation, and deep links such as `/#projects`
- Resume download (PDF) from the header, hero, mobile menu and contact section
- Subtle reveal-on-scroll animations, fully disabled for `prefers-reduced-motion`
- SEO: meta description, canonical URL, Open Graph and Twitter cards, `schema.org/Person` JSON-LD, `robots.txt`
- Custom SVG favicon, Apple touch icon, 1200×630 social preview image
- Custom `404.html` (served automatically by GitHub Pages)
- Semantic HTML, skip link, visible focus styles, ARIA labels on icon-only controls

## Project structure

```
src/
  index.html                  SEO / Open Graph metadata, fonts, JSON-LD
  styles.scss                 Design tokens and shared UI (buttons, chips, reveal)
  app/
    data/portfolio.data.ts    ← ALL content lives here (edit this to update the site)
    layout/                   Header (nav, mobile menu, scroll-spy) and footer
    sections/                 Hero, About, Skills, Experience, Projects, Education, Contact
    shared/                   Icon set, reveal directive, section heading, SiteService
public/
  resume/Nibin-Basheer-E-Resume.pdf   The downloadable resume
  404.html, favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.png, robots.txt
scripts/
  postbuild.mjs               Fills in site URL / GitHub username / base path at deploy time
  assets/                     HTML sources used to render og-image.png and the touch icon
.github/workflows/deploy.yml  Builds and deploys to GitHub Pages on every push to main
```

## Prerequisites

- Node.js **22.12 or newer** (or 20.19+) and npm
- Git

## Install and run locally

```bash
npm install
npm start
```

Open http://localhost:4200. The page reloads when you save a file.

## Build

```bash
npm run build
```

The output goes to `dist/nibin-portfolio/browser/`. To preview the production build, serve that folder with any static server, for example:

```bash
npx http-server dist/nibin-portfolio/browser -p 8080
```

## Updating content

Edit [`src/app/data/portfolio.data.ts`](src/app/data/portfolio.data.ts). Every section reads from it.
To replace the resume, overwrite `public/resume/Nibin-Basheer-E-Resume.pdf` and keep the same file name.

**GitHub username.** By default the GitHub links are filled in automatically from the repository owner when the site is deployed.
To set it explicitly instead, put your username in `PROFILE.github` in `portfolio.data.ts`. While it is empty, local builds simply hide the GitHub links.

## Deploying to GitHub Pages

The site is meant to be published at `https://<your-username>.github.io/`.

1. **Create the repository.** On GitHub, create a new **public** repository named exactly
   `<your-username>.github.io`. Don't add a README, .gitignore or license, because this project already has them.

2. **Push this project:**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

3. **Enable Pages through Actions.** In the repository, go to **Settings → Pages → Build and deployment → Source**
   and choose **GitHub Actions**.

4. **Wait for the deploy.** Open the **Actions** tab. The *Deploy to GitHub Pages* workflow runs on every push to `main`
   (you can also start it by hand with **Run workflow**). When it turns green, the site is live at
   `https://<your-username>.github.io/`.

5. **Check it.** Open the site, click **Download Resume**, try the navigation on a phone, and visit
   `https://<your-username>.github.io/does-not-exist` to see the custom 404 page.

After this, every `git push` to `main` redeploys the site automatically.

### Hosting as a project site instead

If you push to a repository with any other name, for example `portfolio`, the site is served at
`https://<your-username>.github.io/portfolio/`. The workflow detects this and sets the correct base path and 404 links,
so nothing needs to change.

### Previewing a social card

After deployment, paste the site URL into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
to check the preview image and refresh LinkedIn's cache.

## Regenerating the social image or icons (optional)

`public/og-image.png` and `public/apple-touch-icon.png` were rendered from `scripts/assets/og.html` and
`scripts/assets/icon.html` with headless Chrome or Edge:

```bash
chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=public/og-image.png scripts/assets/og.html
```
