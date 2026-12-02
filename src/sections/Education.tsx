import { awards, education, volunteering } from "../data/portfolio";
import { Reveal, Section, Tag } from "../components/ui";

export function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education & recognition" title="Always learning, formally and otherwise.">
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.06} className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-mono text-xs text-muted">{e.dates}</p>
              <p className="font-mono text-xs text-accent">{e.detail}</p>
            </div>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-ink">{e.school}</h3>
            <p className="mt-1 text-ink">{e.degree}</p>
            <p className="text-sm text-muted">{e.location}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {e.courses.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="font-serif text-3xl text-ink">Awards & achievements</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {awards.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 0.04} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <span className="font-medium text-ink">{a.title}</span>
                  <span className="text-muted">{a.body}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-3xl text-ink">Community</h3>
          <Reveal className="mt-6 rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent">Volunteering · {volunteering.location}</p>
            <p className="mt-3 font-medium text-ink">{volunteering.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{volunteering.body}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
