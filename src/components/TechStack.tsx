import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { techStack } from '../data/techStack'

const TechStack = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="tech-stack" ref={ref} className="section-container bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="section-title">Stack Técnico</h2>
        <p className="section-subtitle max-w-3xl mx-auto">
          Tecnologías y herramientas que utilizo para crear soluciones escalables y modernas
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {techStack.map((category, categoryIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.technologies.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: categoryIndex * 0.1 + techIndex * 0.05 }}
                  className="px-3 py-1 bg-gradient-to-r from-primary-100 to-purple-100 text-gray-700 text-sm rounded-full font-medium hover:from-primary-200 hover:to-purple-200 transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default TechStack
