import { Link } from "react-router-dom";
import { btn } from "../components/ui";

export function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-32 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">This page didn't scale.</h1>
      <p className="mt-4 text-muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className={`${btn.primary} mt-8`}>
        Back home
      </Link>
    </div>
  );
}
