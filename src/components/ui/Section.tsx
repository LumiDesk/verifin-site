import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn('border-t border-line bg-canvas py-16 sm:py-20 lg:py-24', className)}
      {...props}
    />
  )
}
