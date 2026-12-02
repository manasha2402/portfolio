import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Category, type Project } from "../data/portfolio";
import { Reveal, Section, Tag } from "../components/ui";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { ArrowUpRight } from "../components/Icons";

const featured = projects.filter((p) => p.featured);
const [primary, ...secondary] = featured;
const others = projects.filter((p) => !p.featured && !p.origin);
const origin = projects.find((p) => p.origin);

function CaseLink({ p, label = "Read case study" }: { p: Project; label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
      {label}
      <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="sr-only">: {p.title}</span>
    </span>
  );
}

function PrimaryCard({ p }: { p: Project }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group block overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[11px] text-accent-ink">Featured</span>
            {p.categories.map((c) => (
              <Tag key={c}>{c}</Tag>
            ))}
          </div>
          <h3 className="mt-5 font-serif text-4xl leading-tight text-ink sm:text-[2.75rem]">{p.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
          {p.metrics && (
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block font-serif text-2xl text-ink sm:text-3xl">{m.value}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{m.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <CaseLink p={p} />
          </div>
        </div>
        <div className="border-t border-line bg-sunken p-4 sm:p-8 lg:border-l lg:border-t-0">
          <div className="flex h-full items-center">
            <ArchitectureDiagram compact />
          </div>
        </div>
      </div>
    </Link>
  );
}

function ProjectCard({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-line-strong"
    >
      {large && (
        <div className="-mx-6 -mt-6 mb-6 aspect-[16/9] overflow-hidden rounded-t-2xl border-b border-line bg-sunken">
          {p.images?.[0] ? (
            <img
              src={p.images[0].src}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : p.metrics?.[0] ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="font-serif text-6xl text-accent">{p.metrics[0].value}</span>
              <span className="mt-1 px-6 font-mono text-[11px] uppercase tracking-widest text-muted">{p.metrics[0].label}</span>
            </div>
          ) : null}
        </div>
      )}
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{p.categories.join(" · ")}</p>
      <h3 className={`mt-3 font-serif leading-tight text-ink ${large ? "text-3xl" : "text-2xl"}`}>{p.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{large ? p.summary : p.tagline}</p>
      {large && p.metrics && (
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {(p.images?.length ? p.metrics : p.metrics.slice(1)).map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block font-serif text-2xl text-accent">{m.value}</span>
                <span className="block text-xs text-muted">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.slice(0, large ? 6 : 4).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <div className="mt-auto pt-6">
        <CaseLink p={p} label={large ? "Read case study" : "Details"} />
      </div>
    </Link>
  );
}

export function Projects() {
  const categories = useMemo(() => {
    const set = new Set<Category>();
    others.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return ["All", ...set] as const;
  }, []);
  const [filter, setFilter] = useState<string>("All");
  const shown = filter === "All" ? others : others.filter((p) => p.categories.includes(filter as Category));

  return (
    <Section id="projects" index="03" eyebrow="Selected work" title={<>Projects that go past the <em className="text-accent">happy path</em>.</>}>
      {primary && (
        <Reveal>
          <PrimaryCard p={primary} />
        </Reveal>
      )}

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {secondary.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <ProjectCard p={p} large />
          </Reveal>
        ))}
      </div>

      <div className="mt-24">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-serif text-3xl text-ink">More projects</h3>
              <p className="mt-2 text-muted">Systems, ML, embedded and design experiments from coursework and hackathons.</p>
            </div>
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                    filter === c ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {origin && (
          <Reveal className="mt-10">
            <Link
              to={`/projects/${origin.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border border-dashed border-line-strong p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">Where my coding journey began</p>
                <p className="mt-1.5 text-muted">
                  <span className="text-ink">{origin.title}</span> — {origin.summary}
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-muted transition-colors group-hover:text-accent" />
            </Link>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
