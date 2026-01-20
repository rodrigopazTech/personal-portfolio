export interface TechCategory {
  name: string
  technologies: string[]
  icon?: string
}

export const techStack: TechCategory[] = [
  {
    name: 'Lenguajes',
    technologies: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL']
  },
  {
    name: 'Frameworks Frontend',
    technologies: ['React', 'Thymeleaf', 'Tailwind CSS', 'Bootstrap 5', 'HTML5', 'CSS3']
  },
  {
    name: 'Frameworks Backend',
    technologies: ['Spring Boot', 'Node.js', 'Express', 'FastAPI', 'Streamlit']
  },
  {
    name: 'Bases de Datos',
    technologies: ['PostgreSQL', 'SQL Server', 'Firebase', 'Supabase']
  },
  {
    name: 'Herramientas & DevOps',
    technologies: ['Docker', 'Git', 'GitHub', 'Linux', 'Raspberry Pi', 'systemd', 'VSCode']
  },
  {
    name: 'Arquitectura',
    technologies: ['APIs REST', 'JWT', 'MVC', 'WebSockets']
  },
  {
    name: 'IA & Automatización',
    technologies: ['Bots', 'Chatbots', 'n8n', 'RAG', 'Machine Learning']
  }
]
