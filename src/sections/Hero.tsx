import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { profile } from "../data/portfolio";
import { btn } from "../components/ui";
import { ArrowRight, Download, GitHub, LinkedIn, Mail } from "../components/Icons";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section aria-label="Introduction" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-24">
      <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-end">
        <div>
          <motion.p {...fade(0)} className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
            {profile.eyebrow}
          </motion.p>
          <motion.h1 {...fade(0.08)} className="mt-6 font-serif text-5xl leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Hi, I'm {profile.name}.
            <span className="mt-3 block text-muted">
              I build software that works, <em className="text-accent">scales</em> and makes a difference.
            </span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to={{ pathname: "/", hash: "#projects" }} className={btn.primary}>
              View my work <ArrowRight />
            </Link>
            <a href={profile.resume} target="_blank" rel="noopener" className={btn.secondary}>
              <Download /> Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink">
                <LinkedIn />
              </a>
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink">
                  <GitHub />
                </a>
              )}
              <a href={`mailto:${profile.email}`} aria-label="Send email" className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink">
                <Mail />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.aside {...fade(0.32)} aria-label="Currently" className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-center gap-2 text-sm text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </div>
          <dl className="mt-5 divide-y divide-line">
            {profile.now.map((n) => (
              <div key={n.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-sm">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">{n.label}</dt>
                <dd className="text-ink">{n.value}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>

      <motion.dl {...fade(0.4)} className="mt-16 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
        {profile.stats.map((s) => (
          <div key={s.label} className="bg-paper px-4 py-6 sm:px-8">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-4xl text-ink sm:text-5xl">{s.value}</span>
              <span className="mt-1 block text-xs text-muted sm:text-sm">{s.label}</span>
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
