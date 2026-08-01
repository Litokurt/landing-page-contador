/**
 * Archivo único de configuración del sitio.
 * Toda la información editable de la landing (marca, textos, servicios,
 * testimonios, contacto, redes sociales, etc.) vive aquí para que la
 * plantilla pueda reutilizarse fácilmente con distintos clientes sin
 * tocar los componentes.
 */

import heroAccountant from '@/assets/images/hero/hero-accountant.png'
import heroAccountantMobile from '@/assets/images/hero/hero_mobile.png'
import aboutTeam from '@/assets/images/about/about-team.png'

export const siteConfig = {
  name: 'Estudio Contable R&C',
  tagline: 'Contabilidad & Finanzas',
  logo: {
    text: 'Estudio Contable',
    highlight: 'R&C',
    subtitle: 'Contabilidad & Finanzas',
  },

  whatsapp: {
    number: '51987654321',
    defaultMessage: 'Hola, quisiera más información sobre sus servicios contables.',
  },

  contact: {
    phone: '+51 987 654 321',
    whatsappDisplay: '+51 987 654 321',
    email: 'contacto@estudiorcc.com',
    address: 'Av. Javier Prado Este 1234, Of. 501',
    addressSecondary: 'San Isidro, Lima - Perú',
    hours: 'Lun - Vie: 9:00 am - 6:00 pm',
    mapEmbedUrl:
      'https://www.google.com/maps?q=San+Isidro,Lima,Peru&output=embed',
  },

  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    tiktok: '',
    youtube: '',
  },

  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: '¿Por qué elegirnos?', href: '#por-que-elegirnos' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    eyebrow: 'Contabilidad con propósito',
    titleLine1: 'Ordenamos tus números,',
    titleLine2: 'impulsamos tus metas.',
    description:
      'Brindamos soluciones contables y financieras para que tu empresa cumpla, crezca y sea rentable.',
    features: [
      { icon: 'ShieldCheck', label: 'Cumplimiento tributario' },
      { icon: 'Users', label: 'Asesoría personalizada' },
      { icon: 'TrendingUp', label: 'Información confiable' },
      { icon: 'Users2', label: 'Acompañamiento constante' },
    ],
    primaryCta: { label: 'Solicita una asesoría gratuita', icon: 'MessageCircle' },
    secondaryCta: { label: 'Agendar reunión', icon: 'CalendarDays' },
    image: {
      src: heroAccountant,
      mobileSrc: heroAccountantMobile,
      alt: 'Asesor contable trabajando en su laptop',
    },
    statsCard: [
      { icon: 'UserRound', value: '+12', label: 'Años de experiencia' },
      { icon: 'Users', value: '+400', label: 'Clientes satisfechos' },
      { icon: 'Handshake', value: '100%', label: 'Compromiso y confianza' },
      { icon: 'Building2', value: '+500', label: 'Proyectos realizados' },
    ],
  },

  services: {
    eyebrow: 'Nuestros servicios',
    title: 'Soluciones integrales para tu negocio',
    description: 'Nos adaptamos a las necesidades de tu empresa con un servicio integral y cercano.',
    items: [
      {
        icon: 'FileText',
        title: 'Contabilidad Empresarial',
        description: 'Llevamos tu contabilidad al día con información clara y precisa.',
      },
      {
        icon: 'FileCheck2',
        title: 'Asesoría Tributaria',
        description: 'Te orientamos en el cumplimiento de tus obligaciones tributarias.',
      },
      {
        icon: 'LineChart',
        title: 'Asesoría Financiera',
        description: 'Analizamos tu situación financiera y te ayudamos a tomar mejores decisiones.',
      },
      {
        icon: 'Users',
        title: 'Constitución de Empresas',
        description: 'Te acompañamos en todo el proceso de inicio y formalización.',
      },
      {
        icon: 'ClipboardList',
        title: 'Planillas y Remuneraciones',
        description: 'Gestionamos tus planillas de forma eficiente y sin errores.',
      },
      {
        icon: 'Globe2',
        title: 'Outsourcing Contable',
        description: 'Externaliza tu contabilidad y enfócate en hacer crecer tu negocio.',
      },
    ],
  },

  whyChooseUs: {
    eyebrow: 'Nuestra propuesta de valor',
    title: '¿Por qué elegirnos?',
    subtitle:
      'Trabajamos para que puedas enfocarte en hacer crecer tu empresa mientras nosotros nos encargamos de la parte contable y tributaria.',
    items: [
      {
        icon: 'UserCheck',
        title: 'Asesoría personalizada',
        description: 'Cada empresa tiene necesidades diferentes. Brindamos soluciones adaptadas a cada cliente.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Cumplimiento tributario',
        description: 'Te ayudamos a cumplir correctamente con SUNAT y demás obligaciones tributarias.',
      },
      {
        icon: 'FileBarChart2',
        title: 'Información financiera clara',
        description: 'Presentamos información ordenada para facilitar la toma de decisiones.',
      },
      {
        icon: 'Handshake',
        title: 'Experiencia y confianza',
        description: 'Años de experiencia respaldando a empresas y emprendedores.',
      },
      {
        icon: 'Clock',
        title: 'Atención oportuna',
        description: 'Respondemos de manera rápida y mantenemos una comunicación constante.',
      },
      {
        icon: 'TrendingUp',
        title: 'Compromiso con tu crecimiento',
        description: 'Nos convertimos en un aliado estratégico para impulsar el desarrollo de tu negocio.',
      },
    ],
    banner: {
      quote: 'Más que un estudio contable, somos un aliado estratégico para el crecimiento de tu empresa.',
      cta: { label: 'Solicitar una asesoría', icon: 'MessageCircle' },
    },
  },

  about: {
    eyebrow: 'Sobre nosotros',
    title: 'Más que contadores, somos tus aliados estratégicos',
    description:
      'En Estudio Contable R&C combinamos experiencia, tecnología y compromiso para brindar un servicio de calidad que genera confianza y resultados.',
    checklist: [
      'Enfoque personalizado en cada cliente',
      'Confidencialidad y ética profesional',
      'Información clara, oportuna y confiable',
      'Acompañamiento constante en cada etapa de tu negocio',
    ],
    cta: { label: 'Conoce más sobre nosotros', icon: 'ArrowRight' },
    image: {
      src: aboutTeam,
      alt: 'Oficina de Estudio Contable R&C',
    },
    stats: [
      { icon: 'Handshake', value: '+12', label: 'Años de experiencia' },
      { icon: 'Users', value: '+400', label: 'Clientes satisfechos' },
      { icon: 'Building2', value: '+500', label: 'Proyectos realizados' },
      { icon: 'Handshake', value: '100%', label: 'Compromiso y confianza' },
    ],
  },

  testimonials: {
    eyebrow: 'Lo que dicen nuestros clientes',
    title: 'Historias de confianza y éxito',
    items: [
      {
        quote:
          'El equipo de R&C nos ayuda a tener el control total de nuestras finanzas y tomar decisiones con seguridad. Son más que contadores, son verdaderos aliados.',
        name: 'Carlos M.',
        role: 'Gerente General - Inversiones CM',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 5,
      },
      {
        quote:
          'Gracias a su asesoría tributaria optimizamos nuestros impuestos y evitamos contingencias con SUNAT. 100% recomendados.',
        name: 'María L.',
        role: 'Directora Administrativa - Corporación ML',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 5,
      },
      {
        quote:
          'Profesionales, responsables y siempre disponibles. Nos acompañaron en todo el proceso de formalización de nuestra empresa.',
        name: 'Jorge R.',
        role: 'Emprendedor',
        avatar: 'https://randomuser.me/api/portraits/men/46.jpg',
        rating: 5,
      },
    ],
  },

  faq: {
    eyebrow: 'Tu éxito, nuestro compromiso',
    items: [
      {
        question: '¿Qué tipo de empresas atienden?',
        answer:
          'Atendemos micro, pequeñas y medianas empresas de distintos rubros, así como personas naturales con negocio que requieren asesoría contable y tributaria.',
      },
      {
        question: '¿Cómo es el proceso para comenzar?',
        answer:
          'Agendamos una reunión gratuita para conocer tu negocio, evaluamos tus necesidades y te presentamos una propuesta a la medida.',
      },
      {
        question: '¿Los servicios incluyen representación ante SUNAT?',
        answer:
          'Sí, te acompañamos y representamos en tus trámites y consultas ante SUNAT y otras entidades relacionadas.',
      },
      {
        question: '¿Trabajan con empresas de todo el Perú?',
        answer:
          'Sí, brindamos atención remota y presencial a empresas de Lima y de todas las regiones del país.',
      },
      {
        question: '¿Qué documentos necesito para iniciar?',
        answer:
          'Depende del servicio, pero generalmente solicitamos tu RUC, comprobantes de pago y documentación básica de la empresa.',
      },
    ],
    banner: {
      title: '¿Tienes otra consulta?',
      description: 'Estamos aquí para ayudarte.',
      primaryCta: { label: 'Escríbenos por WhatsApp', icon: 'MessageCircle' },
      secondaryCta: { label: 'Agendar reunión gratuita', icon: 'CalendarDays' },
      image: {
        src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
        alt: 'Persona usando una calculadora',
      },
    },
  },

  cta: {
    title: '¿Listo para llevar tu empresa al siguiente nivel?',
    description: 'Agenda una reunión gratuita y descubre cómo podemos ayudarte.',
    button: { label: 'Agendar reunión ahora', icon: 'CalendarDays' },
    icon: 'CalendarClock',
  },

  contactSection: {
    eyebrow: 'Contacto',
    title: 'Contáctanos',
    subtitle: 'Estamos listos para ayudarte a hacer crecer tu negocio.',
    locationNote: {
      title: 'Atendemos de manera presencial y virtual en todo el Perú.',
      description:
        'Brindamos asesoría personalizada para empresas, emprendedores y profesionales, adaptándonos a tus necesidades.',
    },
    socialTitle: 'Síguenos',
    banner: {
      title: 'Agenda una asesoría gratuita',
      description: 'Cuéntanos sobre tu negocio y te contactaremos a la brevedad.',
      cta: { label: 'Escríbenos por WhatsApp', icon: 'MessageCircle' },
    },
  },

  footer: {
    description:
      'Brindamos soluciones contables y financieras para que tu empresa crezca con bases sólidas.',
    linksColumns: [
      {
        title: 'Enlaces',
        links: [
          { label: 'Inicio', href: '#inicio' },
          { label: 'Servicios', href: '#servicios' },
          { label: '¿Por qué elegirnos?', href: '#por-que-elegirnos' },
          { label: 'Nosotros', href: '#nosotros' },
          { label: 'Testimonios', href: '#testimonios' },
          { label: 'Contacto', href: '#contacto' },
        ],
      },
      {
        title: 'Servicios',
        links: [
          { label: 'Contabilidad Empresarial', href: '#servicios' },
          { label: 'Asesoría Tributaria', href: '#servicios' },
          { label: 'Asesoría Financiera', href: '#servicios' },
          { label: 'Constitución de Empresas', href: '#servicios' },
          { label: 'Planillas y Remuneraciones', href: '#servicios' },
          { label: 'Outsourcing Contable', href: '#servicios' },
        ],
      },
    ],
    copyright: '© 2026 Estudio Contable R&C. Todos los derechos reservados.',
    madeBy: { label: 'INTECSOLT', href: 'https://intecsolt.com' },
  },
}

export default siteConfig
