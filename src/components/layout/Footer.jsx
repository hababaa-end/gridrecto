import { ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, SOCIAL_LINKS, STUDIO_EMAIL } from '../../data/navigation'
import { assetUrl } from '../../lib/assetUrl'
import Container from '../ui/Container'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-14 md:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-block font-display text-2xl font-bold tracking-tight text-fg"
            >
              GridRecto<span className="text-lime">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Independent digital product, brand, and motion studio partnering with ambitious
              founders worldwide.
            </p>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="mt-4 inline-block text-sm font-medium text-fg underline decoration-white/25 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
            >
              {STUDIO_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 md:col-span-7 md:justify-items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-muted">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-sm text-fg/85 transition-colors hover:text-lime"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-muted">
                Social
              </p>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2.5 text-sm text-fg/85 transition-colors hover:text-lime"
                    >
                      {social.icon && (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface transition-colors duration-200 group-hover:border-lime/60 group-hover:bg-lime/15"
                        >
                          <img
                            src={assetUrl(social.icon)}
                            alt=""
                            loading="lazy"
                            className="h-3.5 w-3.5 object-contain brightness-0 invert opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                          />
                        </span>
                      )}
                      <span>{social.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} GridRecto. All rights reserved.</p>
          <p>Concept studio portfolio showcase.</p>
        </div>
      </Container>
    </footer>
  )
}
