import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { useBooking } from '../../context/useBooking'
import { useLanguage } from '../../context/useLanguage'
import { getNavLinks, NAV_SECTION_IDS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import Button from '../ui/Button'
import Container from '../ui/Container'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openBooking } = useBooking()
  const { lang, t } = useLanguage()

  const navLinks = getNavLinks(lang)
  const activeSection = useActiveSection(NAV_SECTION_IDS)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-ink/80 py-3.5 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <Container className="flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label={t.nav.homeAria}
            className="font-display text-2xl font-bold tracking-tight text-fg transition-opacity hover:opacity-85"
          >
            GRID<span className="text-lime">.</span>
          </a>

          <nav aria-label={t.nav.primaryAria} className="hidden items-center gap-7 lg:gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-lime"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher compact className="md:hidden" />
            <LanguageSwitcher className="hidden md:inline-flex" />

            <div className="hidden md:block">
              <Button variant="primary" size="sm" onClick={() => openBooking()}>
                {t.nav.cta}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={t.nav.openMenuAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface/80 text-fg transition-colors hover:border-lime hover:text-lime md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onStartProject={() => openBooking()}
      />
    </>
  )
}
