import { BarChart3 } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function Footer() {
  const { footer, logo } = siteConfig

  return (
    <footer className="bg-navy-dark pt-16 text-white">
      <div className="container-section grid grid-cols-1 gap-12 sm:grid-cols-3">
        <div>
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber">
              <BarChart3 size={22} strokeWidth={2.4} />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-base font-semibold text-white">
                {logo.text} <span className="text-amber">{logo.highlight}</span>
              </span>
              <span className="block text-[11px] uppercase tracking-wide text-white/60">{logo.subtitle}</span>
            </span>
          </a>
          <p className="mt-5 text-sm leading-relaxed text-white/70">{footer.description}</p>
        </div>

        {footer.linksColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">{column.title}</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-section mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row">
        <p>{footer.copyright}</p>
        <p>
          Hecho por{' '}
          <a
            href={footer.madeBy.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber transition-colors hover:text-amber-light"
          >
            {footer.madeBy.label}
          </a>
        </p>
      </div>
    </footer>
  )
}
