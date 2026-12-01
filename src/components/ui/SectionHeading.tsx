import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  inverted?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'font-mono text-[11px] font-medium tracking-[0.18em] uppercase',
            inverted ? 'text-white/50' : 'text-muted',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'mt-3 text-[2rem] leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem] lg:text-[3rem]',
          inverted ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-base leading-7 sm:text-lg sm:leading-8',
            inverted ? 'text-white/60' : 'text-muted',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
