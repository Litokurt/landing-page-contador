import { getIcon } from '@/utils/icons'

/**
 * Componente reutilizable para mostrar cifras destacadas (años de
 * experiencia, clientes, proyectos, etc.). Se usa tanto en la tarjeta
 * flotante del Hero como en la barra de estadísticas de la sección
 * "Nosotros".
 */
export default function Statistics({ items, variant = 'bar', className = '' }) {
  if (variant === 'card') {
    return (
      <ul className={`flex flex-col divide-y divide-white/10 ${className}`}>
        {items.map((stat) => {
          const Icon = getIcon(stat.icon)
          return (
            <li key={stat.label} className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0 sm:gap-4 sm:py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber sm:h-11 sm:w-11">
                {Icon && <Icon size={20} />}
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-bold text-white sm:text-xl">{stat.value}</span>
                <span className="block text-xs text-white/75">{stat.label}</span>
              </span>
            </li>
          )
        })}
      </ul>
    )
  }

  if (variant === 'bar-dark') {
    return (
      <ul
        className={`grid grid-cols-2 divide-y divide-white/10 rounded-2xl bg-navy shadow-panel sm:grid-cols-4 sm:divide-y-0 sm:divide-x sm:divide-white/10 ${className}`}
      >
        {items.map((stat) => {
          const Icon = getIcon(stat.icon)
          return (
            <li key={stat.label} className="flex flex-col items-center gap-2 px-4 py-6 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-amber">
                {Icon && <Icon size={20} />}
              </span>
              <span className="text-xl font-bold text-white sm:text-2xl">{stat.value}</span>
              <span className="text-xs font-medium text-white/75">{stat.label}</span>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <ul
      className={`grid grid-cols-2 divide-y divide-slate-100 rounded-2xl bg-white shadow-panel sm:grid-cols-4 sm:divide-y-0 sm:divide-x ${className}`}
    >
      {items.map((stat) => {
        const Icon = getIcon(stat.icon)
        return (
          <li key={stat.label} className="flex flex-col items-center gap-2 px-4 py-6 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy/5 text-amber-dark">
              {Icon && <Icon size={20} />}
            </span>
            <span className="text-xl font-bold text-navy sm:text-2xl">{stat.value}</span>
            <span className="text-xs font-medium text-ink-muted">{stat.label}</span>
          </li>
        )
      })}
    </ul>
  )
}
