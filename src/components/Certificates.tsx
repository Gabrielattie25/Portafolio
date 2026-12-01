import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Maximize2, X } from 'lucide-react'
import { certificados } from '../data'
import { Reveal } from './anim'
import { SectionHeader } from './Section'

type Cert = (typeof certificados)[number]

function TiltImage({ c, onOpen }: { c: Cert; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 150, damping: 18 })
  const shine = useTransform(
    [px, py] as never,
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%)`,
  )
  return (
    <div style={{ perspective: 1200 }}>
      <motion.button
        ref={ref}
        onClick={onOpen}
        aria-label={`Ampliar certificado ${c.titulo}`}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onMouseLeave={() => {
          px.set(0.5)
          py.set(0.5)
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-45px_rgba(17,17,19,0.5)]"
      >
        <img src={c.imagen} alt={`Certificado ${c.titulo}`} className="block w-full" />
        <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: shine }} />
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-line bg-card/90 px-3 py-1.5 text-[12px] opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" /> Ampliar
        </span>
      </motion.button>
    </div>
  )
}

export default function Certificates() {
  const [open, setOpen] = useState<Cert | null>(null)
  return (
    <section id="certificados" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          numero="02 — Certificados"
          titulo="Certificados"
          intro="Cursos y acreditaciones que he completado, cada uno con su enlace oficial de verificación."
        />
        {certificados.map((c) => (
          <div key={c.titulo} className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <Reveal>
              <TiltImage c={c} onOpen={() => setOpen(c)} />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="label mb-4 flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-accent" /> Certificado verificado
              </p>
              <h3 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1] tracking-[-0.03em]">
                {c.titulo}
              </h3>
              <dl className="mt-8 space-y-4 border-t border-line pt-6">
                <div>
                  <dt className="label">Emisor</dt>
                  <dd className="mt-1 text-[15px]">{c.emisor}</dd>
                </div>
                <div>
                  <dt className="label">Fecha</dt>
                  <dd className="mt-1 text-[15px]">{c.fecha}</dd>
                </div>
              </dl>
              <p className="mt-6 text-[15px] leading-relaxed text-ink/75">{c.descripcion}</p>
              <a
                href={c.verificar}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                Verificar
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Reveal>
          </div>
        ))}
      </div>

      {createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-paper/90 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              src={open.imagen}
              alt={`Certificado ${open.titulo}`}
              className="max-h-[88vh] max-w-full rounded-xl border border-line shadow-2xl"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
            />
            <button
              aria-label="Cerrar"
              className="absolute right-4 top-4 rounded-full border border-line bg-card p-2.5"
              onClick={() => setOpen(null)}
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </section>
  )
}
