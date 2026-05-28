import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

export default function App() {
  return (
    <>
      <Background />
      <Navbar />

      <section id="center">
        <Hero />
      </section>

      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}
