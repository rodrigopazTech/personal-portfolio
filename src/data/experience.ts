export interface Experience {
  company: string
  position: string
  period: string
  description: string
  achievements: string[]
  location?: string
}

export const experiences: Experience[] = [
  {
    company: 'Financiera para el Bienestar',
    position: 'Desarrollador Java Full Stack',
    period: '2024 – Actualidad',
    location: 'Ciudad de México',
    description: 'Entidad Gubernamental - Desarrollo de sistemas empresariales para procesos jurídicos y administrativos',
    achievements: [
      'Liderazgo en diseño y desarrollo de SIAJ (Sistema de Integración de Asuntos Jurídicos) con autenticación, control de accesos por roles y panel administrativo',
      'Participación activa en migración de sistema de nómina de Oracle a Spring Boot + PostgreSQL mediante diseño de APIs REST, validaciones y soporte a frontend',
      'Configuración de entornos y despliegues con Docker, mejorando estabilidad y consistencia',
      'Supervisión técnica de 3 desarrolladores en programa de servicio social, asegurando calidad de código y cumplimiento de entregables',
      'Capacitación técnica en SQL con PostgreSQL, JavaScript y Python, enfocada en aplicación práctica y resolución de problemas'
    ]
  }
]

export interface Education {
  degree: string
  institution: string
  period: string
  location?: string
  description?: string
}

export const education: Education[] = [
  {
    degree: 'Ingeniería en Informática',
    institution: 'Unidad Profesional Interdisciplinaria de Ingeniería y Ciencias Sociales y Administrativas (IPN)',
    period: 'Egreso: 2025',
    location: 'Ciudad de México',
    description: 'Formación en ingeniería de software, sistemas de información y tecnologías emergentes'
  }
]
