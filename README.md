# Manasha Sekar — Software Engineer Portfolio

**🌐 Live site: [manashasekar.onrender.com](https://manashasekar.onrender.com)**

Personal portfolio of Manasha Sekar — software engineer and MS Computer Science student at
Northeastern University (graduating Dec 2026), with professional experience in enterprise
applications, full-stack development and cloud-based distributed systems.

[LinkedIn](https://www.linkedin.com/in/manashasekar) · [GitHub](https://github.com/manasha2402) · [Resume](https://manashasekar.onrender.com/Manasha_Sekar_Resume.pdf)

![Portfolio home page](docs/home.jpg)

## Highlights

- **Project case studies** — every project has its own page (`/projects/:slug`) covering the problem,
  technical approach, key features, individual contributions and measured results.
- **Featured: [Distributed Music Streaming Simulation](https://manashasekar.onrender.com/projects/distributed-music-streaming)** —
  Go microservices on AWS ECS Fargate, load-tested with Locust, with a custom theme-aware SVG architecture diagram.
- **Light and dark mode** — follows the system setting, with a manual toggle that remembers your choice.
- **Filterable project gallery** by category (Distributed Systems, Full-Stack, AI / ML, Systems, and more).
- **Accessible** — semantic landmarks, skip link, keyboard focus styles, `aria` labels, and animations
  that respect `prefers-reduced-motion`.
- **SEO-ready** — meta and Open Graph tags, JSON-LD `Person` schema, sitemap and robots.txt.
- **Content-driven** — all text, links, experience and projects live in one typed data file.

![Distributed Music Streaming case study in dark mode](docs/case.jpg)

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS v4 with CSS-variable design tokens (warm neutrals + terracotta accent) |
| Motion | Framer Motion — scroll reveals, filter transitions, mobile menu |
| Routing | React Router (client-side case-study pages) |
| Hosting | Render Static Site, auto-deployed from `main` |

## Project structure

```
src/
  data/portfolio.ts   ← all site content: profile, experience, projects, skills, education
  components/         ← Navbar, Footer, ThemeToggle, ArchitectureDiagram, UI primitives, icons
  sections/           ← Hero, About, Experience, Projects, Skills, Education, Interests, Contact
  pages/              ← Home, ProjectPage (case studies), NotFound
public/               ← resume PDF, project screenshots, favicon, sitemap.xml, robots.txt
docs/                 ← README screenshots
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Updating content

Everything on the site comes from **`src/data/portfolio.ts`** — no component changes needed.

- Any link left `undefined` (e.g. a project's `github` or `demo`) is hidden automatically.
- `featured: true` places a project in the top grid; the first featured project becomes the large hero card.
- Project screenshots go in `public/projects/` and are referenced from a project's `images` list.
- To update the resume, replace `public/Manasha_Sekar_Resume.pdf` (keep the file name).

## Deployment

Hosted on **Render** as a Static Site connected to this repository — every push to `main` redeploys automatically.

| Setting | Value |
| --- | --- |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |
| Rewrite rule | `/*` → `/index.html` (Rewrite), so case-study URLs work when opened directly |

```bash
git add .
git commit -m "Describe the change"
git push
```

## License

© 2026 Manasha Sekar. Code may be referenced for learning; please don't republish the content as your own.
