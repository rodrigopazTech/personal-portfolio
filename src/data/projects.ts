export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  role: string
  stack: string[]
  githubUrl: string
  liveUrl?: string
  highlights: string[]
  pmFocus: string[]
  category: 'fullstack' | 'frontend' | 'backend' | 'ai' | 'data' | 'iot'
}

export const projects: Project[] = [
  {
    id: 'siaj',
    title: 'SIAJ - Sistema de Integración de Asuntos Jurídicos',
    description: 'Sistema completo de gestión jurídica con arquitectura modular y liderazgo técnico',
    longDescription: 'Sistema empresarial desarrollado para Financiera para el Bienestar que gestiona procesos jurídicos y administrativos. Incluye múltiples módulos integrados con autenticación, control de accesos por roles y panel administrativo completo.',
    role: 'Líder Técnico del Proyecto',
    stack: ['JavaScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL', 'Thymeleaf'],
    githubUrl: 'https://github.com/rodrigopazTech/juridico',
    highlights: [
      'Liderazgo técnico y supervisión de 3 desarrolladores',
      'Sistema completo con autenticación y control de accesos por roles',
      'Arquitectura frontend modular (agenda, audiencias, calendario, expedientes, notificaciones, recordatorios, usuarios)',
      'Documentación técnica extensa (análisis de BD, migración frontend, plan de implementación backend)'
    ],
    pmFocus: [
      'Planificación y organización de módulos complejos',
      'Gestión de equipo y transferencia de conocimiento',
      'Migración de sistemas legacy',
      'Documentación técnica y procesos'
    ],
    category: 'fullstack'
  },
  {
    id: 'butcher-buddy',
    title: 'Butcher Buddy POS',
    description: 'Sistema POS completo para carnicerías con integración IoT y hardware',
    longDescription: 'Sistema Point of Sale completo desarrollado desde cero para carnicerías en México. Incluye aplicación web full stack, integración con hardware (básculas) mediante Raspberry Pi, y middleware en Python para comunicación en tiempo real vía WebSocket.',
    role: 'Desarrollador Full Stack (único desarrollador)',
    stack: ['TypeScript', 'React', 'Node.js', 'Python', 'Raspberry Pi', 'Docker', 'WebSockets'],
    githubUrl: 'https://github.com/rodrigopazTech/butcher-buddy-pos',
    highlights: [
      'Desarrollo completo end-to-end (frontend + backend + infraestructura)',
      'Integración hardware-software con Raspberry Pi y básculas',
      'Sistema de producción con Docker y deployment automatizado',
      'Comunicación en tiempo real mediante WebSockets'
    ],
    pmFocus: [
      'Visión de producto desde cero',
      'Desarrollo de solución comercial completa',
      'Arquitectura de sistema completo end-to-end',
      'Integración de múltiples tecnologías'
    ],
    category: 'iot'
  },
  {
    id: 'habittwelve',
    title: 'HabitTwelve',
    description: 'App de gestión de hábitos y planificación anual con enfoque en cuatrimestres',
    longDescription: 'Aplicación web para establecer planes anuales organizados en 4 cuatrimestres. Ayuda a los usuarios a definir metas, establecer períodos de tiempo para cada objetivo y organizar su año de manera efectiva.',
    role: 'Producto y Desarrollo',
    stack: ['TypeScript', 'React'],
    githubUrl: 'https://github.com/rodrigopazTech/habitTwelve',
    highlights: [
      'Gestión de hábitos y planificación anual',
      'Organización por cuatrimestres',
      'UX/UI intuitiva y moderna'
    ],
    pmFocus: [
      'Product thinking y diseño de experiencia',
      'Organización de metas y gestión de tiempo',
      'Enfoque en hábitos y productividad personal'
    ],
    category: 'frontend'
  },
  {
    id: 'fullstakpro',
    title: 'FullStakPro',
    description: 'Plataforma educativa para gestión de cursos y aprendizaje',
    longDescription: 'Plataforma web donde los usuarios pueden inscribirse a cursos. Sistema completo de gestión educativa con interfaz moderna y funcionalidades de administración.',
    role: 'Producto y Desarrollo',
    stack: ['JavaScript', 'React'],
    githubUrl: 'https://github.com/rodrigopazTech/fullstakpro',
    highlights: [
      'Plataforma educativa completa',
      'Sistema de gestión de cursos',
      'Experiencia de usuario optimizada'
    ],
    pmFocus: [
      'Producto educativo y experiencia de aprendizaje',
      'Gestión de contenido educativo',
      'Diseño centrado en el usuario'
    ],
    category: 'fullstack'
  },
  {
    id: 'aulabot',
    title: 'AulaBot Academia Inteligente',
    description: 'Bot inteligente para academias con integración de IA',
    longDescription: 'Bot desarrollado específicamente para academias que utiliza inteligencia artificial para mejorar la experiencia educativa y automatizar procesos administrativos.',
    role: 'Desarrollo con IA',
    stack: ['TypeScript', 'IA/ML', 'Bots'],
    githubUrl: 'https://github.com/rodrigopazTech/aulabot-academia-inteligente',
    highlights: [
      'Integración de IA para automatización',
      'Bot inteligente para academias',
      'Mejora de procesos educativos'
    ],
    pmFocus: [
      'Innovación con IA aplicada',
      'Mejora de sistemas existentes mediante automatización',
      'Solución de problemas educativos con tecnología'
    ],
    category: 'ai'
  },
  {
    id: 'streamlitapp',
    title: 'Dashboard de Ventas',
    description: 'Dashboard interactivo de análisis de ventas desarrollado con Python',
    longDescription: 'Dashboard de visualización de datos de ventas desarrollado con Streamlit. Permite análisis en tiempo real, visualización de métricas clave y toma de decisiones basada en datos.',
    role: 'Análisis de Datos',
    stack: ['Python', 'Streamlit', 'Data Visualization'],
    githubUrl: 'https://github.com/rodrigopazTech/streamlitapp',
    highlights: [
      'Visualización de datos interactiva',
      'Análisis de negocio en tiempo real',
      'Dashboard con métricas clave'
    ],
    pmFocus: [
      'Data-driven decisions',
      'Métricas y KPIs para toma de decisiones',
      'Visualización efectiva de información de negocio'
    ],
    category: 'data'
  }
]
