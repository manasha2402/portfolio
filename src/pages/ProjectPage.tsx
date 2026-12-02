import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { profile, projects } from "../data/portfolio";
import { Reveal, Tag, btn } from "../components/ui";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from "../components/Icons";
import { NotFound } from "./NotFound";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{label}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="relative pl-6 leading-relaxed text-ink before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
          {it}
        </li>
      ))}
    </ul>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = p ? `${p.title} | ${profile.name}` : `Not found | ${profile.name}`;
    return () => {
      document.title = `${profile.name} | ${profile.title}`;
    };
  }, [p]);

  if (!p) return <NotFound />;
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 md:pt-16">
      <Link to={{ pathname: "/", hash: "#projects" }} className={btn.ghost}>
        <ArrowLeft /> All projects
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {p.categories.join(" · ")}
          {p.team && <> · {p.team}</>}
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl">{p.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        {(p.links.github || p.links.demo) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.github && (
              <a href={p.links.github} target="_blank" rel="noopener noreferrer" className={btn.secondary}>
                <GitHub /> Source code
              </a>
            )}
            {p.links.demo && (
              <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                Live demo <ArrowUpRight />
              </a>
            )}
          </div>
        )}
      </motion.header>

      {p.metrics && (
        <Reveal className="mt-14">
          <dl className={`grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${p.metrics.length > 2 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2"}`}>
            {p.metrics.map((m) => (
              <div key={m.label} className="bg-surface p-5 sm:p-6">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl text-ink sm:text-4xl">{m.value}</span>
                  <span className="mt-1 block text-xs leading-snug text-muted sm:text-sm">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {p.visual === "music-architecture" && (
        <Reveal className="mt-10 rounded-2xl border border-line bg-surface p-4 sm:p-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">Architecture</p>
          <ArchitectureDiagram />
        </Reveal>
      )}

      {p.images && p.images.length > 0 && (
        <div className={`mt-10 grid gap-4 ${p.images.length > 1 ? "md:grid-cols-2" : ""}`}>
          {p.images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.06}>
              <figure className="overflow-hidden rounded-2xl border border-line bg-sunken">
                <img src={img.src} alt={img.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      <div className="mt-14">
        {p.problem && (
          <Block label="Problem">
            <p className="text-lg leading-relaxed text-ink">{p.problem}</p>
          </Block>
        )}
        {p.approach && (
          <Block label="Approach">
            <p className="text-lg leading-relaxed text-ink">{p.approach}</p>
          </Block>
        )}
        <Block label="Key features">
          <List items={p.features} />
        </Block>
        {p.contributions && (
          <Block label="My contribution">
            <List items={p.contributions} />
          </Block>
        )}
        {p.findings && (
          <Block label="Results">
            <List items={p.findings} />
          </Block>
        )}
        {p.concepts && (
          <Block label="Concepts">
            <div className="flex flex-wrap gap-2">
              {p.concepts.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
            </div>
          </Block>
        )}
      </div>

      <Link
        to={`/projects/${next.slug}`}
        className="group mt-10 flex items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Next project</p>
          <p className="mt-2 font-serif text-3xl text-ink">{next.title}</p>
        </div>
        <ArrowRight className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
      </Link>
    </article>
  );
}
