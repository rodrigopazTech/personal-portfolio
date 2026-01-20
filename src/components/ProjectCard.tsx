import { motion } from 'framer-motion'
import { Project } from '../data/projects'
import { ExternalLink, Github, Lock } from 'lucide-react'

interface ProjectCardProps {
  project: Project
  index: number
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const categoryColors: Record<string, string> = {
    fullstack: 'bg-blue-100 text-blue-800',
    frontend: 'bg-green-100 text-green-800',
    backend: 'bg-purple-100 text-purple-800',
    ai: 'bg-pink-100 text-pink-800',
    data: 'bg-orange-100 text-orange-800',
    iot: 'bg-indigo-100 text-indigo-800',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group hover:scale-105 transition-transform duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[project.category] || 'bg-gray-100 text-gray-800'}`}>
            {project.category.toUpperCase()}
          </span>
          {project.isPrivate && (
            <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Privado
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {project.isPrivate ? (
            <div className="text-gray-400 cursor-not-allowed" title="Repositorio privado - Código disponible bajo solicitud">
              <Lock className="w-5 h-5" />
            </div>
          ) : project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary-600 transition-colors"
              aria-label={`Ver código de ${project.title} en GitHub`}
            >
              <Github className="w-5 h-5" />
            </a>
          ) : null}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary-600 transition-colors"
              aria-label={`Ver demo de ${project.title}`}
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
        {project.title}
      </h3>
      
      <p className="text-gray-600 mb-4">{project.description}</p>

      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Rol:</p>
        <p className="text-sm text-gray-600">{project.role}</p>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Stack Tecnológico:</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Logros Destacados:</p>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          {project.highlights.slice(0, 3).map((highlight, idx) => (
            <li key={idx}>{highlight}</li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm font-semibold text-gray-700 mb-2">Enfoque PM:</p>
        <div className="flex flex-wrap gap-2">
          {project.pmFocus.slice(0, 2).map((focus, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded"
            >
              {focus}
            </span>
          ))}
        </div>
        {project.isPrivate && (
          <p className="text-xs text-gray-500 italic mt-3">
            Repositorio privado - Código disponible bajo solicitud para revisión
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default ProjectCard
