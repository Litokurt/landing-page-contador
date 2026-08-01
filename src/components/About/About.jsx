import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site'
import Reveal from '@/components/common/Reveal'
import Benefits from '@/components/Benefits/Benefits'
import Statistics from '@/components/Statistics/Statistics'

export default function About() {
  const { about } = siteConfig

  return (
    <section id="nosotros" className="bg-surface-alt py-20 sm:py-24">
      <div className="container-section grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal className="max-w-xl">
          <p className="section-eyebrow mb-3">{about.eyebrow}</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{about.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{about.description}</p>

          <Benefits items={about.checklist} className="mt-7" />

          <a
            href="#contacto"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-card sm:text-base"
          >
            {about.cta.label}
            <ArrowRight size={18} />
          </a>
        </Reveal>

        <Reveal variant="in" delay={150} className="relative pb-14 sm:pb-20">
          <img
            src={about.image.src}
            alt={about.image.alt}
            loading="lazy"
            width="1000"
            height="720"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-panel"
          />
          <Statistics items={about.stats} variant="bar" className="absolute -bottom-2 left-1/2 w-[92%] -translate-x-1/2 sm:-bottom-4" />
        </Reveal>
      </div>
    </section>
  )
}
