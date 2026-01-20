import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { experiences } from '../data/experience'
import { Briefcase } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" ref={ref} className="section-container bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="section-title">Experiencia Profesional</h2>
        <p className="section-subtitle max-w-3xl mx-auto">
          Experiencia trabajando en sistemas empresariales y liderando equipos de desarrollo
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="card relative pl-8 border-l-4 border-primary-500"
          >
            <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>

            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-900">{exp.position}</h3>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-lg font-semibold text-primary-600">{exp.company}</span>
                {exp.location && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{exp.location}</span>
                  </>
                )}
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{exp.period}</span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{exp.description}</p>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Logros Clave:</h4>
              <ul className="space-y-2">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start text-gray-700">
                    <span className="text-primary-500 mr-2 mt-1">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Experience
