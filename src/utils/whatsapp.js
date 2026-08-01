import { siteConfig } from '@/config/site'

export function buildWhatsappLink(message) {
  const { number, defaultMessage } = siteConfig.whatsapp
  const text = encodeURIComponent(message || defaultMessage)
  return `https://wa.me/${number}?text=${text}`
}
