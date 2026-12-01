import { Check } from 'lucide-react'
import { screenshotSrc } from '../../content/screenshots'
import { useContent } from '../../features/locale/useContent'
import { useTheme } from '../../features/theme/theme-context'
import { Container } from '../ui/Container'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { PhoneFrame } from './PhoneFrame'

export function DashboardSection() {
  const content = useContent()
  const { resolvedTheme } = useTheme()
  const screen = content.screens.items[2]

  return (
    <Section id="dashboard">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={content.dashboard.eyebrow}
              title={content.dashboard.title}
              description={content.dashboard.description}
            />

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {content.dashboard.points.map((point) => (
                <li key={point} className="flex items-start gap-3 py-3">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted/60"
                    aria-hidden="true"
                    strokeWidth={2}
                  />
                  <span className="text-sm leading-6 text-muted">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-[380px] border border-line bg-surface p-6 sm:p-8">
            <PhoneFrame
              src={screenshotSrc('reports', resolvedTheme)}
              alt={screen?.alt ?? ''}
              className="mx-auto w-[210px] sm:w-[280px]"
            />

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 text-center">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  {content.dashboard.balanceLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">+9,003.20</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  {content.dashboard.budgetLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">130%</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  {content.dashboard.netWorthLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">57,930.60</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  )
}
