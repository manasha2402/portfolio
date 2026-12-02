# Manasha Sekar — Portfolio

React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Vite

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

## Editing content

**Everything lives in `src/data/portfolio.ts`** — profile, links, experience, projects, skills,
education, awards and interests. Search that file for `TODO` to find placeholders.

- A link left `undefined` (e.g. `profile.github`, a project's `links.github`) is hidden on the site.
- Set `featured: true` on a project to show it in the top grid; the first featured one is the hero card.
- To replace the resume, overwrite `public/Manasha_Sekar_Resume.pdf` (keep the same name).

## Structure

```
src/
  data/portfolio.ts        ← all content
  components/              ← Navbar, Footer, ThemeToggle, ArchitectureDiagram, UI primitives, icons
  sections/                ← Hero, About, Experience, Projects, Skills, Education, Contact/Interests
  pages/                   ← Home, ProjectPage (case studies at /projects/:slug), NotFound
public/                    ← resume PDF, favicon, robots.txt, sitemap.xml, Netlify _redirects
vercel.json / netlify.toml ← hosting config (SPA rewrites for case-study URLs)
```

## Deploy

### Option A — Vercel (recommended, free)
```bash
npx vercel          # first run: log in, accept defaults (framework: Vite)
npx vercel --prod   # publishes to https://<project-name>.vercel.app
```
Or push this folder to a GitHub repo and import it at vercel.com/new.

### Option B — Netlify Drop (no account setup beyond sign-up)
Run `npm run build`, then drag the `dist/` folder onto https://app.netlify.com/drop.

### After deploying
Replace `https://manashasekar.vercel.app` with your real URL in `index.html`, `public/robots.txt`,
`public/sitemap.xml` and `profile.siteUrl`, then redeploy.
