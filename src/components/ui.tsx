import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Fades content up as it scrolls into view. Respects reduced-motion via <MotionConfig>. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 ${className}`}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{index}</span> — {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] leading-none text-muted">
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</div>;
}

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200";

export const btn = {
  primary: `${btnBase} bg-accent text-accent-ink hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--accent)]`,
  secondary: `${btnBase} border border-line-strong text-ink hover:-translate-y-0.5 hover:border-ink`,
  ghost: "inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:text-accent hover:underline",
};
