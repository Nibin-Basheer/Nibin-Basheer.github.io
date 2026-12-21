# Nibin Basheer — Developer Portfolio

Personal portfolio of **Nibin Basheer E**, Full Stack Developer (Angular · ASP.NET Core · SQL Server).

Built with **React 19 + TypeScript**, **Vite**, **Tailwind CSS 4**, **Framer Motion** and **Lucide** icons.
No router and no GSAP: it is a single page, and Framer Motion covers every animation.

![Desktop screenshot](docs/screenshots/full-1440.png)

## Features

- Sections: Hero, About, Technical Skills, Experience timeline, Featured Projects, Education, Contact, Footer
- Floating navigation: transparent at the top, blurred panel on scroll, active-section highlight, animated mobile menu (Esc closes it, page scroll is locked while open)
- Custom cursor (dot + trailing ring that grows over links and buttons), only on mouse/trackpad devices
- Magnetic buttons with animated arrows and rising hover fills
- Cards with 3D tilt and pointer-tracked border lighting
- Background: faint grid, drifting light pools and a light that follows the mouse
- Hero: word-by-word name reveal, rotating role text, a tilting full-stack "request flow" panel with moving data packets, parallax technology badges
- Scroll-triggered section reveals, a scroll-linked experience timeline, CSS product mockups that animate into view
- Resume download (original PDF) from the navigation, hero, mobile menu and contact section
- Contact by email (mailto plus copy-to-clipboard); there is no fake contact form
- Accessibility: semantic landmarks, skip link, visible focus rings, ARIA labels, keyboard-operable menu
- Every animation respects `prefers-reduced-motion`; pointer effects switch off on touch devices
- SEO: title, meta description, canonical URL, Open Graph and Twitter cards, `schema.org/Person` JSON-LD, `robots.txt`, `sitemap.xml`, favicon set, 1200×630 social image
- Self-hosted variable fonts (Inter, Space Grotesk): no third-party font requests

## Project structure

```
src/
  data/portfolio.ts        ← ALL site content (edit this to update the site)
  data/types.ts            TypeScript interfaces for the content
  components/              Navbar, Footer, CustomCursor, MagneticButton, TiltCard,
                           Reveal, SplitText, SectionHeading, Background, Logo, BrandIcons
  sections/                Hero, About, Skills, Experience, Projects (+ CSS mockups),
                           Education, Contact
  hooks/                   useMediaQuery (pointer / reduced motion), useActiveSection, useScrolled
  animations/variants.ts   Shared easing and Framer Motion variants
  styles/global.css        Design tokens (Tailwind @theme), base styles, utilities, keyframes
public/
  resume/Nibin-Basheer-E-Resume.pdf   The original resume, unmodified
  images/og-image.png                 Social preview image
  favicon/                            favicon.svg, favicon-32.png, apple-touch-icon.png
scripts/assets/            HTML sources the social image and touch icon were rendered from
.github/workflows/deploy.yml          Build + deploy to GitHub Pages on every push to main
vite.config.ts             Base path, site URL, generated 404.html / robots.txt / sitemap.xml
```

## Run it locally

Requires Node.js 20.19+ or 22.12+ (the workflow uses Node 22).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

The build reads two optional environment variables (the GitHub workflow sets both for you):

| Variable    | Purpose                                     | Default                          |
|-------------|---------------------------------------------|----------------------------------|
| `BASE_PATH` | URL path the site is served from            | `/`                              |
| `SITE_URL`  | Absolute site URL for canonical / OG tags   | `https://nibin-basheer.github.io/` |

To test a project-site build locally: `BASE_PATH=/portfolio/ npm run build && BASE_PATH=/portfolio/ npm run preview`,
then open http://localhost:4173/portfolio/.
(On Windows Git Bash, prefix with `MSYS_NO_PATHCONV=1` so `/portfolio/` is not rewritten into a Windows path.)

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
It detects the right base path automatically, so the same code works for both kinds of site.

### Option A: user site — `https://nibin-basheer.github.io/`

1. The repository must be named exactly `Nibin-Basheer.github.io`.
2. Push this project to its `main` branch:
   ```bash
   git remote add origin https://github.com/Nibin-Basheer/Nibin-Basheer.github.io.git
   git push -u origin main
   ```
   If that repository already holds another site, push with care: replacing its history needs `git push --force`, which deletes the old site's commits on GitHub.
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Watch the **Actions** tab. When "Deploy to GitHub Pages" is green, the site is live.

### Option B: project site — `https://nibin-basheer.github.io/portfolio/`

1. Create a repository named `portfolio` (any name works; the name becomes the URL path).
2. Push this project to its `main` branch:
   ```bash
   git remote add origin https://github.com/Nibin-Basheer/portfolio.git
   git push -u origin main
   ```
3. **Settings → Pages → Source: GitHub Actions**, then wait for the workflow to finish.

## Updating content

Everything visible on the site comes from [`src/data/portfolio.ts`](src/data/portfolio.ts):
personal details and links, hero text, about paragraphs, skills, experience, projects, education and navigation.
To replace the resume, overwrite `public/resume/Nibin-Basheer-E-Resume.pdf` (keep the file name, or update `resumeUrl` and `resumeFileName`).

Project descriptions are deliberately general. They name no customers and show no internal URLs, credentials or database structures.
The project visuals are CSS mockups labelled "Illustrative mockup", not screenshots of production systems.

## Screenshots

| 1920 px | 1440 px | 768 px | 390 px |
|---|---|---|---|
| ![](docs/screenshots/full-1920.png) | ![](docs/screenshots/full-1440.png) | ![](docs/screenshots/full-768.png) | ![](docs/screenshots/full-390.png) |
