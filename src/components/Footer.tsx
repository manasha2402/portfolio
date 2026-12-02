import { profile } from "../data/portfolio";
import { GitHub, LinkedIn, Mail } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed and built with React, TypeScript & Tailwind.
        </p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} className="hover:text-ink" aria-label="Email">
            <Mail />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink" aria-label="LinkedIn">
            <LinkedIn />
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink" aria-label="GitHub">
              <GitHub />
            </a>
          )}
          <a href="#top" className="font-mono text-xs uppercase tracking-widest hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
