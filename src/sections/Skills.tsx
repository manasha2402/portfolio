import { skills } from "../data/portfolio";
import { Reveal, Section } from "../components/ui";

export function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Toolkit" title="The stack I reach for.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 4) * 0.05} className="h-full bg-surface p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent">{g.group}</h3>
            <ul className="mt-4 space-y-1.5">
              {g.items.map((s) => (
                <li key={s} className="text-[15px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
