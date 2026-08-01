import { MessageCircle } from 'lucide-react'
import { buildWhatsappLink } from '@/utils/whatsapp'

/**
 * Botón flotante de WhatsApp. El número y el mensaje predeterminado se
 * configuran en src/config/site.js (siteConfig.whatsapp).
 */
export default function FloatingWhatsapp() {
  return (
    <a
      href={buildWhatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-panel transition-transform duration-300 ease-out hover:scale-110 active:scale-95"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <MessageCircle size={28} className="relative" fill="currentColor" strokeWidth={0} />
    </a>
  )
}
