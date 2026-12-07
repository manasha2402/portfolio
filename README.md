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

Live at **https://manashasekar.onrender.com**, hosted as a Render **Static Site** connected to
`github.com/manasha2402/portfolio`.

- Every push to `main` redeploys automatically.
- Render settings: Build Command `npm install && npm run build`, Publish Directory `dist`.
- Keep the rewrite rule `/*` → `/index.html` (Rewrite) so `/projects/...` links work on refresh.

To publish a change:
```bash
git add .
git commit -m "Describe the change"
git push
```
