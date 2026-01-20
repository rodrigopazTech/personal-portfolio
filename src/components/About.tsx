import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="section-container bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">Sobre Mí</h2>
        <p className="section-subtitle text-center max-w-3xl mx-auto">
          Desarrollador Java Full Stack con experiencia en sistemas empresariales basados en Spring Boot
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Mi Pasión</h3>
            <p className="text-gray-700 leading-relaxed">
              Soy apasionado por imaginar, organizar y gestionar proyectos tecnológicos. 
              Me encanta crear soluciones que resuelvan problemas reales y mejoren la experiencia 
              de los usuarios.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Enfoque en IA</h3>
            <p className="text-gray-700 leading-relaxed">
              Tengo un gran interés en desarrollar usando IA para mejorar sistemas existentes 
              o crear nuevos ones. Mi propósito es crear, gestionar o desarrollar software 
              que tenga un impacto positivo.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Liderazgo Técnico</h3>
            <p className="text-gray-700 leading-relaxed">
              Cuento con experiencia en liderazgo técnico y transferencia de conocimiento. 
              He supervisado equipos de desarrollo y me enfoco en crear arquitecturas escalables 
              y mantenibles.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Disponibilidad Remota</h3>
            <p className="text-gray-700 leading-relaxed">
              Estoy disponible para trabajar de forma remota y tengo experiencia trabajando 
              en equipos distribuidos. Me adapto fácilmente a diferentes zonas horarias y 
              metodologías de trabajo colaborativo.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-12 bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Intereses Técnicos</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['Modernización de software', 'Migración de sistemas legacy', 'Automatización con n8n', 'Soluciones de IA aplicada (RAG)'].map((interest, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-white rounded-full text-gray-700 font-medium shadow-sm hover:shadow-md transition-shadow"
            >
              {interest}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About
