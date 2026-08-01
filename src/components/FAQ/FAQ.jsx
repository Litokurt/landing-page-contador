import { useState } from 'react'
import { CalendarDays, ChevronDown, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { buildWhatsappLink } from '@/utils/whatsapp'
import Reveal from '@/components/common/Reveal'

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
      >
        <span className="text-sm font-semibold text-navy sm:text-base">{item.question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-amber-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const { faq } = siteConfig
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-surface-alt py-20 sm:py-24">
      <div className="container-section grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <Reveal>
          <p className="section-eyebrow mb-6">{faq.eyebrow}</p>
          <div className="flex flex-col gap-4">
            {faq.items.map((item, index) => (
              <FaqItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </Reveal>

        <Reveal variant="in" delay={150}>
          <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-panel sm:p-10">
            <img
              src={faq.banner.image.src}
              alt={faq.banner.image.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="relative">
              <h3 className="text-2xl font-bold sm:text-3xl">{faq.banner.title}</h3>
              <p className="mt-2 text-white/80">{faq.banner.description}</p>
            </div>

            <div className="relative mt-8 flex flex-col gap-3">
              <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={18} />
                {faq.banner.primaryCta.label}
              </a>
              <a href="#contacto" className="btn-secondary-dark">
                <CalendarDays size={18} />
                {faq.banner.secondaryCta.label}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
