import { useEffect, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { perfil, secciones } from '../data'

/* Línea de progreso fina arriba */
export function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  )
}

/* Resplandor tenue que sigue al cursor (solo con ratón) */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 80, damping: 20 })
  const sy = useSpring(y, { stiffness: 80, damping: 20 })
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 250)
      y.set(e.clientY - 250)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])
  if (!enabled) return null
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[500px] w-[500px] rounded-full"
      style={{
        x: sx,
        y: sy,
        background: 'radial-gradient(circle, rgba(39,71,245,0.07) 0%, rgba(39,71,245,0) 60%)',
      }}
    />
  )
}

/* Grano y orbes de fondo */
export function Backdrop() {
  return (
    <>
      <div className="grain" aria-hidden />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="orb left-[-10%] top-[2%] h-[480px] w-[480px] bg-[#dfe4ff] opacity-70" />
        <div className="orb right-[-12%] top-[22%] h-[520px] w-[520px] bg-[#ecebe6] opacity-90" style={{ animationDelay: '-6s' }} />
        <div className="orb left-[20%] top-[48%] h-[420px] w-[420px] bg-[#e4e8ff] opacity-60" style={{ animationDelay: '-12s' }} />
        <div className="orb right-[5%] top-[75%] h-[460px] w-[460px] bg-[#e9e7e1] opacity-80" style={{ animationDelay: '-3s' }} />
      </div>
    </>
  )
}

/* Navegación fija: transparente arriba, borrosa al bajar, sección activa subrayada */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secciones.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-line/80 bg-paper/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
        <a href="#inicio" className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">
          {perfil.nombre[0]}
          {perfil.apellidos[0]}
          <span className="text-accent">.</span>
        </a>
        <ul className="flex w-full items-center justify-between gap-1 sm:w-auto sm:gap-8">
          {secciones.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`relative block py-2 text-[11px] font-medium tracking-wide transition-colors sm:text-[13px] ${
                  active === s.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {s.label}
                {active === s.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
