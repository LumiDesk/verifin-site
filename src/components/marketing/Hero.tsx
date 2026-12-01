import { ArrowDown, Download } from 'lucide-react'
import { useContent } from '../../features/locale/useContent'
import { useLocale } from '../../features/locale/locale-context'
import { useTheme } from '../../features/theme/theme-context'
import { homePath } from '../../i18n/routing'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { PhoneFrame } from './PhoneFrame'

function HeroShowcase() {
  const { resolvedTheme } = useTheme()
  const content = useContent()
  const screen = content.screens.items[0]

  return (
    <div className="mx-auto w-full max-w-[360px] border border-line bg-surface p-6 sm:p-8 lg:max-w-[400px]">
      <PhoneFrame
        src={`/screenshots/home-${resolvedTheme}.jpg`}
        alt={screen?.alt ?? ''}
        priority
        className="mx-auto w-[210px] sm:w-[270px]"
      />
      <p className="mt-6 text-center font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
        {screen?.label}
      </p>
      <p className="mt-1 text-center text-xs leading-5 text-muted">{screen?.description}</p>
    </div>
  )
}

export function Hero() {
  const { locale } = useLocale()
  const content = useContent()

  return (
    <section className="relative">
      <Container className="relative">
        <div className="grid items-center gap-12 pt-16 pb-20 lg:grid-cols-2 lg:gap-16 lg:pt-24 lg:pb-28">
          <div className="relative z-10 max-w-[620px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {content.hero.badge}
            </div>

            <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.05em] text-balance text-ink sm:text-[3.75rem] lg:text-[4.25rem]">
              {content.hero.titleLead} <br />
              <span className="text-ink">{content.hero.titleAccent}</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{content.hero.description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`${homePath(locale)}#download`} size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                {content.hero.downloadCta}
              </ButtonLink>
              <ButtonLink href={`${homePath(locale)}#features`} variant="secondary" size="lg">
                {content.hero.featuresCta}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <p className="mt-5 text-sm text-muted">{content.hero.note}</p>
          </div>

          <HeroShowcase />
        </div>
      </Container>
    </section>
  )
}
