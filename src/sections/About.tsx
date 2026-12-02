import { about, expertise } from "../data/portfolio";
import { Reveal, Section } from "../components/ui";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={<>Engineer by training, curious about what happens <em className="text-accent">under load</em>.</>}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-ink" : ""}>{p}</p>
          ))}
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {expertise.map((e, i) => (
            <li key={e.title}>
              <Reveal delay={i * 0.05} className="group h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-medium text-ink">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
