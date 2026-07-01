import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="dark">
      <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-[#070b14] dark:text-slate-100">
        <Navigation />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Certifications />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
