import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronsDown, ExternalLink, Globe } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getCaseStudies, getShowcaseFilters } from '../../data/caseStudies'
import { assetUrl } from '../../lib/assetUrl'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import CaseStudyModal from './CaseStudyModal'

function BrowserPreviewMedia({ study, hoverHint }) {
  const [failed, setFailed] = useState(!study.image)
  const resolvedSrc = assetUrl(study.image)

  if (failed || !study.image) {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ background: study.fallback }}
      />
    )
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-ink"
      style={{ background: study.fallback }}
    >
      <img
        src={resolvedSrc}
        alt={`${study.client} website preview`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={
          study.scrollablePreview
            ? 'block h-auto w-full transition-transform duration-[3800ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-transform group-hover:-translate-y-[62%] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0'
            : 'block h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
        }
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent"
      />

      {study.scrollablePreview && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-fg/90 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-0"
        >
          <ChevronsDown className="h-3 w-3 text-lime" />
          <span>{hoverHint}</span>
        </span>
      )}
    </div>
  )
}

export default function SelectedWork() {
  const { lang, t } = useLanguage()
  const studies = getCaseStudies(lang)
  const filters = getShowcaseFilters(lang)
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedStudyId, setSelectedStudyId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const filteredStudies =
    activeFilter === 'all'
      ? studies
      : studies.filter((item) => item.servicePreset === activeFilter)

  const selectedStudy = studies.find((item) => item.id === selectedStudyId) || null

  const handleOpenStudy = (study) => {
    setSelectedStudyId(study.id)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.work.eyebrow}
            title={t.work.title}
            description={t.work.description}
          />
          <p className="text-sm text-muted lg:shrink-0">
            {studies.length} {t.work.counterSuffix}
          </p>
        </div>

        <div
          role="group"
          aria-label={t.work.filterAria}
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            const count =
              filter.id === 'all'
                ? studies.length
                : studies.filter((s) => s.servicePreset === filter.id).length

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'border-lime text-ink font-semibold'
                    : 'border-white/12 bg-surface/75 text-muted hover:border-white/25 hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcase-filter-pill"
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.32,
                      ease: EASE_EDITORIAL,
                    }}
                    className="absolute inset-0 rounded-full bg-lime"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
                <span
                  className={`relative z-10 text-[11px] ${
                    isActive ? 'text-ink/75' : 'text-muted/75'
                  }`}
                >
                  ({count})
                </span>
              </button>
            )
          })}
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study, index) => (
              <motion.article
                key={study.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="group surface-editorial relative flex flex-col overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-lime/40 hover:shadow-[0_24px_60px_-28px_rgba(212,255,63,0.22)]"
              >
                {/* Browser Window Top Bar */}
                <div className="relative z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#101014] px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#FF5F56]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#FFBD2E]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#27C93F]/80" />
                    </span>

                    {study.displayDomain && (
                      <span className="flex min-w-0 items-center gap-1.5 rounded-full border border-white/8 bg-ink/80 px-2.5 py-0.5 text-[11px] text-muted">
                        <Globe className="h-3 w-3 shrink-0 text-lime/80" aria-hidden="true" />
                        <span className="truncate">{study.displayDomain}</span>
                      </span>
                    )}
                  </div>

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-lime/45 bg-lime/10 px-3 py-1 text-[11px] font-semibold text-lime transition-colors hover:bg-lime hover:text-ink"
                    >
                      <span>{t.work.livePreview}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Browser Preview Viewport with Hover Auto-Scroll */}
                <div className="relative border-b border-white/10">
                  <BrowserPreviewMedia study={study} hoverHint={t.work.hoverHint} />
                </div>

                {/* Editorial Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                      <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-[11px] font-semibold text-lime">
                        {study.isConcept ? t.work.demoBadge : t.work.clientBadge}
                      </span>
                      <span className="text-fg/80">{study.category}</span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span>{study.year}</span>
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-fg sm:text-[1.7rem]">
                      <button
                        type="button"
                        onClick={() => handleOpenStudy(study)}
                        aria-label={`${t.work.openStudyAria} ${study.client}`}
                        className="text-left transition-colors group-hover:text-lime cursor-pointer after:absolute after:inset-0 after:z-10"
                      >
                        {study.client}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {study.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {study.highlights?.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 text-[11px] text-fg/80"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg transition-colors group-hover:text-lime"
                    >
                      <span>{t.work.viewDetails}</span>
                      <span className="relative inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-ink/80 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                        <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden" />
                      </span>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <CaseStudyModal
        key={selectedStudy?.id || 'empty'}
        study={selectedStudy}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  )
}
