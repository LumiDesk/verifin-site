import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-[2rem] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink sm:text-[2.5rem] lg:text-[3rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">{description}</p>
      ) : null}
    </div>
  )
}
