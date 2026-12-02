import { useState } from "react";
import { interests, profile } from "../data/portfolio";
import { Reveal, Section, btn } from "../components/ui";
import { Check, Copy, Download, GitHub, LinkedIn, Mail } from "../components/Icons";

export function Interests() {
  return (
    <Section id="interests" index="06" eyebrow="Off the keyboard" title="A few things that keep me curious.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((it, i) => (
          <li key={it.title}>
            <Reveal delay={i * 0.05} className="h-full rounded-2xl bg-sunken p-6">
              <p className="font-serif text-2xl italic text-ink">{it.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
      <Reveal className="rounded-3xl bg-[#1c1917] px-6 py-14 text-[#f6f2ea] ring-1 ring-line sm:px-14 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] opacity-60">
          <span className="text-[#ec8a5e]">07</span> — Contact
        </p>
        <h2 id="contact-title" className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-6xl">
          Hiring for software, backend or cloud roles? <em className="text-[#ec8a5e]">Let's talk.</em>
        </h2>
        <p className="mt-6 max-w-xl text-lg opacity-70">
          I'm graduating in December 2026 and looking for full-time software engineering roles in the US. The fastest way to reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className={btn.primary}>
            <Mail /> {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm transition-colors hover:border-white/60"
            aria-live="polite"
          >
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 opacity-80 hover:opacity-100">
            <LinkedIn /> LinkedIn
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 opacity-80 hover:opacity-100">
              <GitHub /> GitHub
            </a>
          )}
          <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex items-center gap-2 opacity-80 hover:opacity-100">
            <Download /> Resume (PDF)
          </a>
        </div>
      </Reveal>
    </section>
  );
}
