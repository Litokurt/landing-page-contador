import { Quote, Star } from 'lucide-react'
import { siteConfig } from '@/config/site'
import Reveal from '@/components/common/Reveal'

export default function Testimonials() {
  const { testimonials } = siteConfig

  return (
    <section id="testimonios" className="bg-white py-20 sm:py-24">
      <div className="container-section">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow mb-3">{testimonials.eyebrow}</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{testimonials.title}</h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 80}>
              <article className="card-hover flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-card">
                <Quote className="mb-4 text-amber" size={30} fill="currentColor" strokeWidth={0} />
                <p className="grow text-sm leading-relaxed text-ink sm:text-base">“{testimonial.quote}”</p>

                <div className="mt-5 flex gap-1" aria-label={`Calificación: ${testimonial.rating} de 5`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-amber text-amber" />
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    loading="lazy"
                    width="44"
                    height="44"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
                    <p className="text-xs text-ink-muted">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
