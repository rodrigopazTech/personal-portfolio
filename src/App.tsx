import { BrowserRouter as Router } from 'react-router-dom'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Experience />
        <Education />
        <Contact />
      </div>
    </Router>
  )
}

export default App
