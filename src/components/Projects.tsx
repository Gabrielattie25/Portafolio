import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Plus,
  X,
} from 'lucide-react'
import {
  documentos,
  otrosProyectos,
  proyectoDestacado,
  type Captura,
  type Ejercicio,
  type Enlace,
  type Proyecto,
} from '../data'
import { Reveal } from './anim'
import { SectionHeader } from './Section'

const EASE = [0.22, 1, 0.36, 1] as const

const icono = { sitio: Globe, codigo: Code2, pdf: FileText }

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-card/70 px-3 py-1 text-[12px] text-ink/75">
          {t}
        </li>
      ))}
    </ul>
  )
}

function LinkButton({ enlace, primary = false }: { enlace: Enlace; primary?: boolean }) {
  const Icon = icono[enlace.tipo]
  return (
    <a
      href={enlace.href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
        primary
          ? 'bg-ink text-white hover:bg-accent'
          : 'border border-ink/15 bg-card/60 text-ink hover:border-ink/40'
      }`}
    >
      <Icon className="h-4 w-4" />
      {enlace.label}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
    </a>
  )
}

/* ───────── Visor a pantalla completa ───────── */
function Lightbox({
  capturas,
  index,
  onClose,
  onChange,
}: {
  capturas: Captura[]
  index: number
  onClose: () => void
  onChange: (i: number) => void
}) {
  const prev = useCallback(() => onChange((index - 1 + capturas.length) % capturas.length), [index, capturas.length, onChange])
  const next = useCallback(() => onChange((index + 1) % capturas.length), [index, capturas.length, onChange])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])
  const c = capturas[index]
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-paper/90 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={c.alt}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={c.src}
          src={c.src}
          alt={c.alt}
          className="max-h-[86vh] max-w-full rounded-xl border border-line bg-white object-contain shadow-2xl"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      <button
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-4 top-4 rounded-full border border-line bg-card p-2.5 hover:border-ink/40"
      >
        <X className="h-5 w-5" />
      </button>
      {capturas.length > 1 && (
        <>
          <button
            onClick={(e) => (e.stopPropagation(), prev())}
            aria-label="Anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-card p-3 hover:border-ink/40 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => (e.stopPropagation(), next())}
            aria-label="Siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-card p-3 hover:border-ink/40 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 label">
        {index + 1} / {capturas.length}
      </p>
    </motion.div>
  )
}

/* ───────── Collage en ventanas de navegador ───────── */
const tilts = [-4, 3, -2, 5]
const speeds = [-60, 40, -30, 70]

function BrowserFrame({ c, onOpen }: { c: Captura; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="group block w-full overflow-hidden rounded-xl border border-line bg-card text-left shadow-[0_24px_60px_-35px_rgba(17,17,19,0.45)] transition-shadow hover:shadow-[0_30px_70px_-30px_rgba(39,71,245,0.35)]"
      aria-label={`Ampliar: ${c.alt}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-[#f3f2ee] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted">aromatica · documentación</span>
      </div>
      <div className="aspect-[4/5] overflow-hidden bg-white">
        <img
          src={c.src}
          alt={c.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </button>
  )
}

function ParallaxItem({ children, i }: { children: ReactNode; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [speeds[i % 4], -speeds[i % 4]])
  return (
    <motion.div ref={ref} style={{ y, rotate: tilts[i % 4] }}>
      {children}
    </motion.div>
  )
}

function Collage({ capturas }: { capturas: Captura[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      {/* Escritorio: collage inclinado con parallax */}
      <div className="relative mt-16 hidden grid-cols-4 gap-8 px-4 py-10 md:grid">
        {capturas.map((c, i) => (
          <ParallaxItem key={c.src} i={i}>
            <BrowserFrame c={c} onOpen={() => setOpen(i)} />
          </ParallaxItem>
        ))}
      </div>
      {/* Móvil: cuadrícula simple */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:hidden">
        {capturas.map((c, i) => (
          <BrowserFrame key={c.src} c={c} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {createPortal(
        <AnimatePresence>
          {open !== null && (
            <Lightbox capturas={capturas} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

/* ───────── Proyecto destacado ───────── */
function Featured({ p }: { p: Proyecto }) {
  return (
    <article>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <p className="label mb-5">Proyecto destacado · {p.anio}</p>
          <h3 className="font-display text-[clamp(2.6rem,7vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            {p.titulo}
          </h3>
          <p className="mt-3 text-lg text-muted">{p.subtitulo}</p>
          <p className="mt-8 text-[17px] leading-relaxed text-ink/85">{p.descripcion}</p>
          <div className="mt-8">
            <Tags items={p.tecnologias} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.enlaces.map((e, i) => (
              <LinkButton key={e.href} enlace={e} primary={i === 0} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-line bg-card/70 p-6 backdrop-blur sm:p-8">
            <p className="label mb-5">Cómo funciona</p>
            <ul className="space-y-4">
              {p.detalles.map((d, i) => (
                <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-ink/80">
                  <span className="mt-0.5 font-mono text-[12px] text-accent">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-line pt-5">
              <p className="label mb-1.5">Materia</p>
              <p className="text-[15px]">{p.materia}</p>
              <p className="label mb-1.5 mt-4">Equipo</p>
              <p className="text-[15px]">{p.equipo}</p>
            </div>
          </div>
        </Reveal>
      </div>
      {p.capturas && <Collage capturas={p.capturas} />}
    </article>
  )
}

/* ───────── Tarjeta de documento con visor desplegable ───────── */
function DocumentCard({ titulo, detalle, src }: { titulo: string; detalle: string; src: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card/80 backdrop-blur">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <p className="label">Documento</p>
            <p className="mt-0.5 font-medium">{titulo}</p>
            <p className="text-[13px] text-muted">{detalle}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-medium hover:border-ink/40"
          >
            <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
            {open ? 'Ocultar' : 'Vista previa'}
          </button>
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-medium hover:border-ink/40"
          >
            <ExternalLink className="h-4 w-4" /> Abrir PDF
          </a>
          <a
            href={src}
            download
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white hover:bg-accent"
          >
            <Download className="h-4 w-4" /> Descargar
          </a>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden border-t border-line"
          >
            <iframe src={src} title={titulo} className="h-[70vh] w-full bg-white" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ───────── Resolución de problemas ───────── */
function ExerciseItem({ e, n }: { e: Ejercicio; n: number }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="border-b border-line last:border-b-0">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 py-4 text-left"
      >
        <span className="font-mono text-[12px] text-accent">0{n}</span>
        <span className="flex-1 font-medium">{e.titulo}</span>
        <Plus className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-6 pl-0 sm:pl-9 lg:grid-cols-2">
              <div>
                <p className="label mb-2">Problema</p>
                <p className="text-[15px] leading-relaxed text-ink/80">{e.problema}</p>
                <p className="label mb-2 mt-5">Cómo lo resolví</p>
                <ol className="space-y-2">
                  {e.pasos.map((p, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                      <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line text-[11px] text-muted">
                        {i + 1}
                      </span>
                      {p}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="min-w-0">
                <pre className="code-block">
                  <code>{e.codigo}</code>
                </pre>
                <a
                  href={e.enlace}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-3 inline-flex items-center gap-1.5 font-mono text-[12px] text-muted hover:text-ink"
                >
                  <span className="sweep">{e.archivo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

/* ───────── Proyecto desplegable ───────── */
function ProjectRow({ p, n }: { p: Proyecto; n: number }) {
  const [open, setOpen] = useState(false)
  const panel = `panel-${p.id}`
  return (
    <div className="border-t border-line">
      <div className="flex items-center gap-4 py-7 sm:gap-8 sm:py-9">
        <span className="hidden font-mono text-[12px] text-muted sm:block">0{n}</span>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panel}
          className="group flex-1 text-left"
        >
          <span className="block font-display text-[clamp(1.9rem,5.5vw,3.6rem)] font-semibold leading-none tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2">
            {p.titulo}
          </span>
          <span className="mt-2 block text-[15px] text-muted">{p.subtitulo}</span>
        </button>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panel}
          aria-label={open ? `Cerrar ${p.titulo}` : `Abrir ${p.titulo}`}
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-14 sm:w-14 ${
            open ? 'border-accent bg-accent text-white' : 'border-ink/15 hover:border-ink/40'
          }`}
        >
          <ArrowUpRight className={`h-5 w-5 transition-transform duration-500 ${open ? 'rotate-[135deg]' : ''}`} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-12 sm:pl-[52px]">
              <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="text-[17px] leading-relaxed text-ink/85">{p.descripcion}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.detalles.map((d, i) => (
                      <li key={i} className="flex gap-3 text-[15px] text-ink/75">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="label mb-1.5">Materia</p>
                    <p className="text-[15px]">{p.materia}</p>
                  </div>
                  <Tags items={p.tecnologias} />
                  <div className="flex flex-wrap gap-3">
                    {p.enlaces.map((e, i) => (
                      <LinkButton key={e.href} enlace={e} primary={i === 0} />
                    ))}
                  </div>
                </div>
              </div>
              {p.resolucion && (
                <div className="mt-12">
                  <p className="label mb-3">Resolución de problemas</p>
                  <ul className="rounded-2xl border border-line bg-card/70 px-5 backdrop-blur sm:px-6">
                    {p.resolucion.map((e, i) => (
                      <ExerciseItem key={e.titulo} e={e} n={i + 1} />
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          numero="01 — Proyectos"
          titulo="Proyectos"
          intro="Trabajos de mi primer semestre: un recomendador de perfumes hecho en equipo y un sistema en C para repartir el bacheo de forma más justa."
        />
        <Featured p={proyectoDestacado} />

        <div className="mt-20 grid gap-4 sm:mt-24">
          {documentos.map((d) => (
            <Reveal key={d.src}>
              <DocumentCard {...d} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 sm:mt-28">
          <p className="label mb-4">Más proyectos</p>
          {otrosProyectos.map((p, i) => (
            <ProjectRow key={p.id} p={p} n={i + 2} />
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  )
}
