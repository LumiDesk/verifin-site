import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type SectionTone = 'canvas' | 'surface' | 'night'

const toneClasses: Record<SectionTone, string> = {
  canvas: 'border-line bg-canvas',
  surface: 'border-line bg-surface',
  night: 'border-white/10 bg-night text-white',
}

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone
}

export function Section({ tone = 'canvas', className, ...props }: SectionProps) {
  return (
    <section
      className={cn('border-t py-16 sm:py-20 lg:py-24', toneClasses[tone], className)}
      {...props}
    />
  )
}
