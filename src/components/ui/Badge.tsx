import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type BadgeTone = 'default' | 'mint' | 'night'

const toneClasses: Record<BadgeTone, string> = {
  default: 'border-line text-muted',
  mint: 'border-brand/30 text-brand',
  night: 'border-white/20 text-white/60',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

export function Badge({ tone = 'default', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  )
}
