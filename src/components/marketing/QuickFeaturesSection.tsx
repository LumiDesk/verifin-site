import { Calculator, ScanLine, Sparkles } from 'lucide-react'
import { useContent } from '../../features/locale/useContent'
import { Container } from '../ui/Container'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const icons = {
  math: Calculator,
  ai: Sparkles,
  ocr: ScanLine,
}

export function QuickFeaturesSection() {
  const content = useContent()

  return (
    <Section id="features">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={content.quick.eyebrow}
            title={content.quick.title}
            description={content.quick.description}
          />
          <p className="max-w-sm text-sm leading-6 text-muted lg:pb-1 lg:text-right">
            {content.quick.note}
          </p>
        </div>

        <div className="mt-12 grid border border-line md:grid-cols-3">
          {content.quick.items.map((feature, index) => {
            const Icon = icons[feature.key]

            return (
              <article
                key={feature.key}
                className="border-b border-line p-6 transition-colors last:border-b-0 hover:bg-surface md:border-r md:border-b-0 md:last:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-4 w-4 text-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-[-0.02em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{feature.description}</p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                    {content.quick.exampleLabel}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-5 text-ink">{feature.example}</p>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
