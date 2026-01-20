import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { education } from '../data/experience'
import { GraduationCap } from 'lucide-react'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" ref={ref} className="section-container bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="section-title">Formación Académica</h2>
        <p className="section-subtitle max-w-3xl mx-auto">
          Educación formal y formación continua en tecnologías emergentes
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="card relative pl-8 border-l-4 border-purple-500"
          >
            <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-lg font-semibold text-purple-600">{edu.institution}</span>
              {edu.location && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600">{edu.location}</span>
                </>
              )}
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{edu.period}</span>
            </div>
            {edu.description && (
              <p className="text-gray-700 mt-2">{edu.description}</p>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12 bg-gradient-to-r from-purple-50 to-primary-50 rounded-lg p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Idiomas</h3>
        <div className="flex flex-wrap justify-center gap-6">
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">Español</p>
            <p className="text-gray-600">Nativo</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">Inglés</p>
            <p className="text-gray-600">Intermedio</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Education
