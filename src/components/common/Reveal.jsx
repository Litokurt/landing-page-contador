import { useEffect, useRef, useState } from 'react'

/**
 * Envuelve contenido y le aplica una animación suave de aparición
 * (fade-up / fade-in) cuando entra en el viewport.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  variant = 'up',
  delay = 0,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const base = variant === 'in' ? 'transition-opacity duration-700 ease-out' : 'transition-all duration-700 ease-out'
  const hidden = variant === 'in' ? 'opacity-0' : 'opacity-0 translate-y-6'
  const shown = variant === 'in' ? 'opacity-100' : 'opacity-100 translate-y-0'

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${base} ${visible ? shown : hidden} ${className}`}
    >
      {children}
    </Tag>
  )
}
