import { CalendarDays } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { getIcon } from '@/utils/icons'
import Reveal from '@/components/common/Reveal'

export default function CTA() {
  const { cta } = siteConfig
  const Icon = getIcon(cta.icon)

  return (
    <section className="bg-navy py-14 sm:py-16">
      <Reveal className="container-section flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber text-navy-dark">
            {Icon && <Icon size={26} />}
          </span>
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">{cta.title}</h2>
            <p className="mt-1 text-sm text-white/75 sm:text-base">{cta.description}</p>
          </div>
        </div>

        <a href="#contacto" className="btn-primary shrink-0">
          <CalendarDays size={18} />
          {cta.button.label}
        </a>
      </Reveal>
    </section>
  )
}
