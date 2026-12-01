import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Globe2,
  LoaderCircle,
  MapPin,
  Play,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { site } from '../../content/site'
import type { DownloadSource, DownloadSourceId } from '../../content/types'
import { useContent } from '../../features/locale/useContent'
import { useLocale } from '../../features/locale/locale-context'
import { useLatestRelease } from '../../features/releases/useLatestRelease'
import { cn } from '../../lib/cn'
import { formatBytes, formatDate } from '../../lib/format'
import { Badge } from '../ui/Badge'
import { ButtonLink } from '../ui/Button'
import { GitHubIcon } from '../ui/GitHubIcon'
import { Container } from '../ui/Container'
import { Section } from '../ui/Section'

type SourceIcon = ComponentType<{ className?: string }>

const sourceLinks: Record<DownloadSourceId, string> = {
  googlePlay: site.googlePlay,
  pgyer: site.pgyer,
  github: site.releases,
}

function GooglePlayIcon({ className }: { className?: string }) {
  return <Play className={className} fill="currentColor" aria-hidden="true" />
}

const sourceIcons: Record<DownloadSourceId, SourceIcon> = {
  googlePlay: GooglePlayIcon,
  pgyer: MapPin,
  github: GitHubIcon,
}

const fallbackIcon: LucideIcon = Globe2

function SourceRow({ source }: { source: DownloadSource }) {
  const Icon = sourceIcons[source.id] ?? fallbackIcon

  return (
    <a
      href={sourceLinks[source.id]}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 border-b border-line px-5 py-4 transition-colors last:border-b-0 hover:bg-ice"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-ink">{source.label}</p>
          {source.badge ? <Badge>{source.badge}</Badge> : null}
        </div>
        <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
          {source.meta}
        </p>
        <p className="mt-1 text-xs leading-5 text-muted">{source.description}</p>
      </div>

      <span className="hidden text-xs text-muted sm:inline">{source.cta}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-ink"
        aria-hidden="true"
      />
    </a>
  )
}

export function DownloadSection() {
  const { locale } = useLocale()
  const content = useContent()
  const { status, release, asset } = useLatestRelease()
  const playSource = content.download.sources.find((source) => source.id === 'googlePlay')

  const statusIcon = status === 'loading' ? LoaderCircle : status === 'error' ? CircleAlert : Check
  const StatusIcon = statusIcon
  const detail = release
    ? `${formatDate(release.published_at, locale)}${asset ? ` · ${formatBytes(asset.size, locale)}` : ''}`
    : status === 'error'
      ? content.download.versionError
      : content.download.versionLoading

  return (
    <Section id="download">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
              {content.download.eyebrow}
            </p>
            <h2 className="mt-3 text-[2rem] leading-[1.08] font-semibold tracking-[-0.04em] text-balance text-ink sm:text-[2.75rem] lg:text-[3.25rem]">
              {content.download.titleLead} <br />
              <span className="text-muted">{content.download.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">
              {content.download.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              {playSource ? (
                <ButtonLink
                  href={sourceLinks.googlePlay}
                  target="_blank"
                  rel="noreferrer"
                  size="lg"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  {playSource.cta}
                </ButtonLink>
              ) : null}

              <div className="inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-3 gap-y-1 border border-line px-3 py-2 sm:h-11 sm:flex-nowrap sm:py-0">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink">
                  <StatusIcon
                    className={cn('h-3.5 w-3.5 text-muted', status === 'loading' && 'animate-spin')}
                    aria-hidden="true"
                  />
                  {release?.tag_name ?? content.download.loadingShort}
                </span>
                <span className="h-3 w-px bg-line" aria-hidden="true" />
                <span className="text-xs text-muted" aria-live="polite">
                  {detail}
                </span>
              </div>
            </div>

            <p className="mt-5 flex max-w-xl items-start gap-2 text-xs leading-5 text-muted">
              <Smartphone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {content.download.note}
            </p>
          </div>

          <div className="border border-line bg-surface">
            <div className="border-b border-line px-5 py-4">
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-muted uppercase">
                {content.download.sourcesEyebrow}
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-lg font-medium text-ink">{content.download.sourcesTitle}</h3>
                <p className="max-w-[15rem] text-xs leading-5 text-muted sm:text-right">
                  {content.download.sourcesHint}
                </p>
              </div>
            </div>

            {content.download.sources.map((source) => (
              <SourceRow key={source.id} source={source} />
            ))}

            <p className="border-t border-line px-5 py-4 text-xs leading-5 text-muted">
              {content.download.sourcesNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-7 border-t border-line pt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/brand/verifin-icon.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-md border border-line"
            />
            <div>
              <p className="text-sm font-medium text-ink">{content.download.product}</p>
              <p className="mt-1 text-xs text-muted">{content.download.productTagline}</p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                {content.download.labels.latest}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {release?.tag_name ?? (status === 'loading' ? content.download.loadingShort : '—')}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                {content.download.labels.published}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {release ? formatDate(release.published_at, locale) : '—'}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                {content.download.labels.size}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {asset ? formatBytes(asset.size, locale) : 'GitHub Releases'}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                {content.download.labels.arch}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{content.download.archValue}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </Section>
  )
}
