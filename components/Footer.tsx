import Link from "next/link";
import Logo from "./Logo";
import { footerCols } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer border-t border-black/5 bg-white/70 backdrop-blur">
      <div className="site-container footer-links hidden gap-6 py-8 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {footerCols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-2 text-sm font-semibold">{c.title}</h4>
            <ul>
              {c.links.map((l) => <li key={l.t}><Link href={l.h} className="text-sm leading-6 text-copy hover:text-brand">{l.t}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="site-container footer-mobile py-3 sm:hidden">
        {footerCols.map((c) => <details key={c.title} className="border-b border-black/5 last:border-0">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 text-sm font-semibold">
            {c.title}<span className="footer-toggle text-lg font-normal text-brand" aria-hidden>+</span>
          </summary>
          <ul className="pb-3">{c.links.map((l) => <li key={l.t}><Link href={l.h} className="flex min-h-11 items-center py-1.5 text-sm leading-5 text-copy hover:text-brand">{l.t}</Link></li>)}</ul>
        </details>)}
      </div>
      <div className="border-t border-black/5">
        <div className="site-container footer-bottom flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 text-xs text-copy">
          <Logo />
          <div className="flex items-center gap-2 text-brand">
            <a href="https://www.linkedin.com/company/ccentrikinfotech/" target="_blank" rel="noreferrer" aria-label="Ccentrik on LinkedIn" title="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:text-brand-dark">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.29 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.57 1.97 3.57 4.53v5.24Z" /></svg>
            </a>
            <a href="https://www.youtube.com/@Ccentrik-infotech" target="_blank" rel="noreferrer" aria-label="Ccentrik on YouTube" title="YouTube" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:text-brand-dark">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3 3 0 0 0 .5 6.19 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.81 3 3 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3 3 0 0 0 2.12-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" /></svg>
            </a>
            <a href="https://www.instagram.com/ccentrikinfotech/" target="_blank" rel="noreferrer" aria-label="Ccentrik on Instagram" title="Instagram" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:text-brand-dark">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            </a>
          </div>
          <span>Copyright © {new Date().getFullYear()} Ccentrik Infotech Pvt. Ltd.</span>
        </div>
      </div>
    </footer>
  );
}
