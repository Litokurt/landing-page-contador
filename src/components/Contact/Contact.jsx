import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { buildWhatsappLink } from '@/utils/whatsapp'
import Reveal from '@/components/common/Reveal'
import TikTokIcon from '@/components/common/TikTokIcon'

const socialIconMap = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  tiktok: TikTokIcon,
  youtube: Youtube,
}

export default function Contact() {
  const { contact, contactSection, social } = siteConfig
  const socialEntries = Object.entries(social).filter(([, url]) => Boolean(url))

  const infoItems = [
    {
      icon: Phone,
      label: 'Teléfono',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: contact.whatsappDisplay,
      href: buildWhatsappLink(),
      external: true,
    },
    {
      icon: Mail,
      label: 'Correo electrónico',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: MapPin,
      label: 'Dirección',
      value: `${contact.address}, ${contact.addressSecondary}`,
    },
    {
      icon: Clock,
      label: 'Horario de atención',
      value: contact.hours,
    },
  ]

  return (
    <section id="contacto" className="bg-white py-20 sm:py-24">
      <div className="container-section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow mb-3">{contactSection.eyebrow}</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{contactSection.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{contactSection.subtitle}</p>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-2xl rounded-xl bg-surface-alt px-6 py-5 sm:px-7">
          <div className="flex items-start gap-4 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-amber-dark">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-sm font-medium text-navy sm:text-base">{contactSection.locationNote.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {contactSection.locationNote.description}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-9">
            <ul className="flex flex-col gap-5">
              {infoItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-amber-dark">
                      <Icon size={20} />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                        {item.label}
                      </span>
                      <span className="block text-sm font-medium text-navy sm:text-base">{item.value}</span>
                    </span>
                  </>
                )

                if (!item.href) {
                  return (
                    <li key={item.label} className="flex items-start gap-4">
                      {content}
                    </li>
                  )
                }

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 transition-colors duration-300 hover:text-amber-dark"
                    >
                      {content}
                    </a>
                  </li>
                )
              })}
            </ul>

            {socialEntries.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {contactSection.socialTitle}
                </p>
                <div className="mt-4 flex gap-3">
                  {socialEntries.map(([key, url]) => {
                    const Icon = socialIconMap[key]
                    if (!Icon) return null
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={key}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy transition-all duration-300 hover:-translate-y-1 hover:bg-amber hover:text-navy-dark hover:shadow-card"
                      >
                        <Icon size={18} />
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </Reveal>

          <Reveal variant="in" delay={150} className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-panel">
              <iframe
                title={`Ubicación de ${siteConfig.name}`}
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full sm:h-72"
              />
            </div>

            <div className="rounded-2xl bg-navy p-7 text-white shadow-panel sm:p-8">
              <h3 className="text-xl font-bold text-white sm:text-2xl">{contactSection.banner.title}</h3>
              <p className="mt-2 text-sm text-white/75 sm:text-base">{contactSection.banner.description}</p>
              <a href={buildWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
                <MessageCircle size={18} />
                {contactSection.banner.cta.label}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
