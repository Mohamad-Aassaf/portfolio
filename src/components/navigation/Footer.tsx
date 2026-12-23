import { site } from "@/data/site";

export function Footer({ top }: { top: string }) {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href="#main" className="py-2 transition hover:text-text">{top}</a>
      </div>
    </footer>
  );
}
