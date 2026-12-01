import { MotionConfig } from 'framer-motion'
import { perfil } from './data'
import { Backdrop, CursorGlow, Nav, ProgressBar } from './components/chrome'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressBar />
      <CursorGlow />
      <Nav />
      <div className="relative">
        <Backdrop />
        <main className="relative z-10">
          <Hero />
          <Projects />
          <Certificates />
          <About />
          <Contact />
        </main>
        <footer className="relative z-10 border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              © 2026 {perfil.nombre} {perfil.apellidos}
            </p>
            <p>
              {perfil.carrera} · {perfil.universidad}
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
