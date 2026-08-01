import {
  ArrowRight,
  Building2,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Clock,
  FileBarChart2,
  FileCheck2,
  FileText,
  Globe2,
  Handshake,
  LineChart,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  UserRound,
  Users,
  Users2,
} from 'lucide-react'

/**
 * Mapa central de íconos disponibles para referenciar por nombre (string)
 * desde src/config/site.js, evitando importar componentes de lucide-react
 * directamente dentro del archivo de configuración.
 */
export const iconMap = {
  ArrowRight,
  Building2,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Clock,
  FileBarChart2,
  FileCheck2,
  FileText,
  Globe2,
  Handshake,
  LineChart,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  UserRound,
  Users,
  Users2,
}

export function getIcon(name) {
  return iconMap[name] ?? null
}
