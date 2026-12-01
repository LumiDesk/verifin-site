import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { useContent } from '../../features/locale/useContent'
import { useLocale } from '../../features/locale/locale-context'
import { homePath } from '../../i18n/routing'
import { buttonStyles } from '../ui/button-styles'
import { Container } from '../ui/Container'
import { GitHubIcon } from '../ui/GitHubIcon'
import { LanguageToggle } from '../ui/LanguageToggle'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'
import { MobileNav } from './MobileNav'

const navEntries = [
  { key: 'features', hash: 'features' },
  { key: 'privacy', hash: 'privacy' },
  { key: 'screens', hash: 'screens' },
  { key: 'faq', hash: 'faq' },
  { key: 'download', hash: 'download' },
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { locale } = useLocale()
  const content = useContent()
  const home = homePath(locale)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas">
        <Container className="flex h-16 items-center justify-between gap-3 sm:gap-4 lg:gap-6">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label={content.header.mainNav}>
            {navEntries.map((item) => (
              <Link
                key={item.key}
                to={`${home}#${item.hash}`}
                className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-ice hover:text-ink"
              >
                {content.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-1 lg:flex">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label={content.header.github}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-ice hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <Link to={`${home}#download`} className={buttonStyles({ size: 'sm' })}>
              {content.header.download}
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <LanguageToggle />
            <ThemeToggle />
            <Link
              to={`${home}#download`}
              className={buttonStyles({ size: 'sm', className: 'hidden sm:inline-flex' })}
            >
              {content.nav.download}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={content.header.menuOpen}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors hover:bg-ice"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
