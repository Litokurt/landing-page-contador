import { useEffect, useState } from 'react'
import { BarChart3, Menu, MessageCircle, X } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { buildWhatsappLink } from '@/utils/whatsapp'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? 'shadow-card' : 'shadow-none'
      }`}
    >
      <div className="container-section flex h-20 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3" aria-label={siteConfig.name}>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-amber">
            <BarChart3 size={24} strokeWidth={2.4} />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-semibold text-navy sm:text-lg">
              {siteConfig.logo.text}{' '}
              <span className="text-amber-dark">{siteConfig.logo.highlight}</span>
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wide text-ink-muted sm:text-xs">
              {siteConfig.logo.subtitle}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-ink transition-colors hover:text-navy after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-amber after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-card lg:inline-flex"
        >
          <MessageCircle size={18} />
          Escríbenos
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy lg:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-section flex flex-col gap-1 py-4" aria-label="Navegación móvil">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-alt hover:text-navy"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle size={18} />
              Escríbenos
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
