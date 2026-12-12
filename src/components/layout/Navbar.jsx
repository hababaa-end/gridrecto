import { useEffect, useMemo, useState } from 'react'
import { Menu } from 'lucide-react'
import { useBooking } from '../../context/useBooking'
import { NAV_LINKS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import Button from '../ui/Button'
import Container from '../ui/Container'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openBooking } = useBooking()

  const sectionIds = useMemo(() => ['top', ...NAV_LINKS.map((link) => link.id)], [])
  const activeSection = useActiveSection(sectionIds)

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
            ? 'border-b border-white/10 bg-ink/75 py-3.5 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <Container className="flex items-center justify-between gap-6">
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label="Kova Studio home"
            className="font-display text-2xl font-bold tracking-tight text-fg transition-opacity hover:opacity-85"
          >
            KOVA<span className="text-lime">.</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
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

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              className="hidden md:inline-flex"
              onClick={() => openBooking()}
            >
              Start a Project
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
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
