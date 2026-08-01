import { CalendarDays, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { getIcon } from '@/utils/icons'
import { buildWhatsappLink } from '@/utils/whatsapp'
import Reveal from '@/components/common/Reveal'
import Statistics from '@/components/Statistics/Statistics'

function HeroText({ hero }) {
  return (
    <>
      <p className="section-eyebrow mb-4">{hero.eyebrow}</p>
      <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl">
        <span className="block text-navy">{hero.titleLine1}</span>
        <span className="block text-amber-dark">{hero.titleLine2}</span>
      </h1>
      <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">{hero.description}</p>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-4 sm:flex sm:flex-wrap sm:gap-6">
        {hero.features.map((feature) => {
          const Icon = getIcon(feature.icon)
          return (
            <li key={feature.label} className="flex items-center gap-2 text-sm font-medium text-ink">
              {Icon && <Icon size={18} className="shrink-0 text-amber-dark" />}
              <span>{feature.label}</span>
            </li>
          )
        })}
      </ul>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MessageCircle size={18} />
          {hero.primaryCta.label}
        </a>
        <a href="#contacto" className="btn-outline">
          <CalendarDays size={18} />
          {hero.secondaryCta.label}
        </a>
      </div>
    </>
  )
}

export default function Hero() {
  const { hero } = siteConfig

  return (
    <section id="inicio" className="relative overflow-hidden bg-surface-alt">
      {/* Desktop: imagen de fondo dentro del contenedor, con degradado y texto superpuesto */}
      <div className="container-section relative hidden lg:flex lg:items-center lg:py-12">
        <div className="absolute inset-0">
          <img
            src={hero.image.src}
            alt={hero.image.alt}
            loading="lazy"
            className="h-full w-full object-cover object-[65%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-alt from-[38%] via-surface-alt/85 via-[55%] to-transparent" />
        </div>

        <Reveal className="relative max-w-3xl">
          <HeroText hero={hero} />
        </Reveal>

        <div className="absolute right-10 top-1/2 w-64 -translate-y-1/2 rounded-2xl bg-navy p-6 text-white shadow-panel">
          <Statistics items={hero.statsCard} variant="card" />
        </div>
      </div>

      {/* Mobile / Tablet: texto arriba, imagen contenida debajo, estadísticas en franja horizontal */}
      <div className="container-section flex flex-col gap-8 py-10 sm:py-12 lg:hidden">
        <Reveal className="max-w-xl">
          <HeroText hero={hero} />
        </Reveal>

        <Reveal variant="in" delay={150}>
          <img
            src={hero.image.mobileSrc}
            alt={hero.image.alt}
            loading="lazy"
            className="h-[320px] w-full rounded-2xl object-cover shadow-panel sm:h-[420px]"
          />
        </Reveal>

        <Reveal variant="in" delay={220}>
          <Statistics items={hero.statsCard} variant="bar" /> {/*bar-dark*/}
        </Reveal>
      </div>
    </section>
  )
}
