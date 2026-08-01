import { siteConfig } from '@/config/site'
import { getIcon } from '@/utils/icons'
import Reveal from '@/components/common/Reveal'

export default function Services() {
  const { services } = siteConfig

  return (
    <section id="servicios" className="bg-white py-16 sm:py-20">
      <div className="container-section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow mb-3">{services.eyebrow}</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{services.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{services.description}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => {
            const Icon = getIcon(service.icon)
            return (
              <Reveal key={service.title} delay={index * 80}>
                <article className="card-hover flex h-full items-start gap-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-card">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-navy text-amber">
                    {Icon && <Icon size={34} strokeWidth={2} />}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{service.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
