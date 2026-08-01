import { CheckCircle2 } from 'lucide-react'

/**
 * Lista de beneficios/razones para elegir la empresa, representada como
 * checklist. Reutilizable en distintas secciones (por defecto, dentro de
 * "Nosotros").
 */
export default function Benefits({ items, className = '' }) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-amber-dark" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
