import { ArrowUpRight, Github, Mail } from 'lucide-react'
import { perfil } from '../data'
import { Letters, Magnetic, Reveal } from './anim'

export default function Contact() {
  return (
    <section id="contacto" className="relative py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="label mb-6">04 — Contacto</p>
        <Letters
          as="h2"
          text="CONTACTO"
          className="font-display text-[clamp(3rem,13vw,10rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
          from="111113"
          to="2747f5"
          stagger={0.04}
        />
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted">
            ¿Un proyecto, una práctica o una idea? Escríbeme y lo platicamos.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={`mailto:${perfil.correo}`}
            className="group mt-12 inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.4rem,5vw,3.4rem)] font-medium tracking-[-0.02em]"
          >
            <span className="sweep truncate">{perfil.correo}</span>
            <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 text-accent transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${perfil.correo}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" /> Escríbeme
              </a>
            </Magnetic>
            <a
              href={perfil.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-4 text-sm font-medium hover:border-ink/40"
            >
              <Github className="h-4 w-4" /> GitHub · {perfil.githubUsuario}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
