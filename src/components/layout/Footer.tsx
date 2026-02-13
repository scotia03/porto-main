import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
        <p>(c) {new Date().getFullYear()} Portfolio Pribadi</p>
        <div className="flex items-center gap-4">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <p>Dibangun dengan Next.js + TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
