import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { perfil } from '../data'
import { Letters, Magnetic } from './anim'

const EASE = [0.22, 1, 0.36, 1] as const

function RotatingArea() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % perfil.areas.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={perfil.areas[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="inline-block whitespace-nowrap text-accent"
        >
          {perfil.areas[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center pt-20 sm:pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="label !text-ink/70">
              {perfil.universidad} · {perfil.ciudad}
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(3rem,9vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            <Letters text={perfil.nombre} className="block" />
            <Letters text={perfil.apellidos} className="block" from="111113" to="2747f5" delay={0.25} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            className="mt-8 max-w-xl space-y-2"
          >
            <p className="text-lg text-ink/80 sm:text-xl">{perfil.carrera}</p>
            <p className="text-base text-muted sm:text-lg">
              Enfocado en <RotatingArea />
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <a
                href="#proyectos"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                Ver proyectos
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 blur-md transition-all duration-700 group-hover:left-[120%]" />
              </a>
            </Magnetic>
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card/60 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-ink/40"
            >
              Contacto
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-card shadow-[0_30px_80px_-40px_rgba(17,17,19,0.35)]">
            <img
              src={perfil.foto}
              alt={`Foto de ${perfil.nombre} ${perfil.apellidos}`}
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </div>
          <figcaption className="absolute -bottom-4 left-5 right-5 flex items-center justify-between rounded-2xl border border-line bg-card/90 px-4 py-3 backdrop-blur sm:left-6 sm:right-6">
            <span className="label !text-ink/70">{perfil.semestre}</span>
            <span className="flex h-2 w-2 rounded-full bg-accent" />
          </figcaption>
        </motion.figure>
      </div>

      <motion.a
        href="#proyectos"
        aria-label="Bajar a proyectos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="label">Scroll</span>
        <motion.span
          className="block h-8 w-px bg-ink/30"
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.a>
    </section>
  )
}
