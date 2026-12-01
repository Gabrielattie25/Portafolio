import type { ReactNode } from 'react'
import { DrawLine, Letters, Reveal } from './anim'

export function SectionHeader({
  numero,
  titulo,
  intro,
}: {
  numero: string
  titulo: string
  intro?: ReactNode
}) {
  return (
    <div className="mb-14 sm:mb-20">
      <div className="mb-6 flex items-center gap-4">
        <span className="label">{numero}</span>
        <DrawLine className="flex-1" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <Letters
          as="h2"
          text={titulo}
          className="font-display text-[clamp(2.4rem,7vw,5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]"
          from="111113"
          to="2747f5"
          stagger={0.03}
        />
        {intro && (
          <Reveal delay={0.2}>
            <p className="max-w-md text-[15px] leading-relaxed text-muted lg:ml-auto">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  )
}
