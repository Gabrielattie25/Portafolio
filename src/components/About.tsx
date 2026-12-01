import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { sobreMi } from '../data'
import { Counter, Reveal, ScrollWords } from './anim'
import { SectionHeader } from './Section'

function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] })
  return (
    <ol ref={ref} className="relative space-y-10 pl-8">
      <span className="absolute bottom-1 left-[5px] top-1 w-px bg-line" aria-hidden />
      <motion.span
        aria-hidden
        className="absolute bottom-1 left-[5px] top-1 w-px origin-top bg-accent"
        style={{ scaleY: scrollYProgress }}
      />
      {sobreMi.trayectoria.map((t) => (
        <li key={t.titulo} className="relative">
          <span className="absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-accent bg-paper" />
          <p className="label">{t.fecha}</p>
          <p className="mt-1 font-display text-lg font-medium tracking-tight">{t.titulo}</p>
          <p className="text-[14px] text-muted">{t.lugar}</p>
        </li>
      ))}
    </ol>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader numero="03 — Sobre mí" titulo="Sobre mí" />

        <Reveal>
          <p className="max-w-4xl font-display text-[clamp(1.7rem,4.2vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">
            {sobreMi.titular}
          </p>
        </Reveal>

        <ScrollWords
          text={sobreMi.parrafo}
          className="mt-10 max-w-3xl text-[clamp(1.05rem,2vw,1.3rem)] leading-relaxed text-ink"
        />

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {sobreMi.cifras.map((c) => (
            <div key={c.etiqueta} className="bg-card/90 p-7 sm:p-8">
              <p className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.03em]">
                <Counter value={c.valor} suffix={c.sufijo} />
              </p>
              <p className="mt-3 text-[14px] text-muted">{c.etiqueta}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <div>
            <p className="label mb-8">Trayectoria</p>
            <Timeline />
          </div>
          <div>
            <p className="label mb-8">Herramientas</p>
            <ul className="flex flex-wrap gap-2.5">
              {sobreMi.herramientas.map((h, i) => (
                <Reveal key={h} delay={i * 0.04} y={12}>
                  <li className="cursor-default rounded-full border border-line bg-card/70 px-4 py-2 text-[14px] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                    {h}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
