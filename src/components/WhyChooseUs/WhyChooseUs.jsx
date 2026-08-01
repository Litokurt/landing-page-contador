import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { getIcon } from '@/utils/icons'
import { buildWhatsappLink } from '@/utils/whatsapp'
import Reveal from '@/components/common/Reveal'

export default function WhyChooseUs() {
  const { whyChooseUs } = siteConfig

  return (
    <section id="por-que-elegirnos" className="border-t border-slate-100 bg-white py-20 sm:py-24">
      <div className="container-section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow mb-3">{whyChooseUs.eyebrow}</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{whyChooseUs.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{whyChooseUs.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.items.map((item, index) => {
            const Icon = getIcon(item.icon)
            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="card-hover flex h-full items-start gap-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-card">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber text-navy">
                    {Icon && <Icon size={34} strokeWidth={2} />}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="in" delay={150} className="mt-12">
          <div className="flex flex-col items-center gap-6 rounded-2xl bg-navy px-8 py-10 text-center shadow-panel sm:flex-row sm:justify-between sm:px-10 sm:text-left">
            <p className="max-w-xl text-lg font-semibold leading-snug text-white sm:text-xl">
              {whyChooseUs.banner.quote}
            </p>
            <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
              <MessageCircle size={18} />
              {whyChooseUs.banner.cta.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
