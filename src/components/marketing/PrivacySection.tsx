import { Cloud, Database, LockKeyhole, Smartphone, Sparkles } from 'lucide-react'
import { useContent } from '../../features/locale/useContent'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

function DataFlow() {
  const content = useContent()
  const flow = content.privacy.flow

  return (
    <div className="border border-line bg-canvas p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center border border-line text-muted">
          <Smartphone className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-ink">{flow.phone}</p>
          <p className="mt-0.5 text-xs text-muted">{flow.storage}</p>
        </div>
      </div>

      <div className="my-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        <span className="h-px flex-1 bg-line" />
        {flow.onlyWhen}
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border border-line p-4">
          <Cloud className="h-4 w-4 text-muted" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-ink">{flow.webdav}</p>
          <p className="mt-1 text-xs leading-5 text-muted">{flow.webdavDetail}</p>
        </div>
        <div className="border border-line p-4">
          <Sparkles className="h-4 w-4 text-muted" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-ink">{flow.ai}</p>
          <p className="mt-1 text-xs leading-5 text-muted">{flow.aiDetail}</p>
        </div>
      </div>

      <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">{flow.note}</p>
    </div>
  )
}

export function PrivacySection() {
  const content = useContent()

  return (
    <Section id="privacy" tone="surface">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={content.privacy.eyebrow}
              title={content.privacy.title}
              description={content.privacy.description}
            />

            <div className="mt-7 flex flex-wrap gap-2">
              <Badge>
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                {content.privacy.badges.appLock}
              </Badge>
              <Badge>
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                {content.privacy.badges.sqlite}
              </Badge>
              <Badge>
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                {content.privacy.badges.backup}
              </Badge>
            </div>
          </div>

          <DataFlow />
        </div>

        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-6">
          {content.privacy.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-semibold tracking-[-0.04em] text-ink">0</p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
