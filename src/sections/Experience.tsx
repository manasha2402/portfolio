import { experience } from "../data/portfolio";
import { Reveal, Section, Tag } from "../components/ui";

export function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Shipping production software for enterprise clients.">
      <ol className="relative space-y-14 border-l border-line pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-paper sm:-left-[47px]" aria-hidden />
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-3xl text-ink">{job.company}</h3>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{job.location}</p>
              </div>
              {job.summary && <p className="mt-2 max-w-3xl text-muted">{job.summary}</p>}

              <div className="mt-6 space-y-8">
                {job.roles.map((r) => (
                  <div key={r.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="font-medium text-ink">{r.title}</h4>
                      <p className="font-mono text-xs text-muted">
                        {r.start} — {r.end}
                      </p>
                    </div>
                    <ul className="mt-3 max-w-3xl space-y-2.5">
                      {r.bullets.map((b) => (
                        <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-line-strong">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
