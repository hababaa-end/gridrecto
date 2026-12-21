import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { getCaseStudies } from '../../data/caseStudies'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import SmartImage from '../ui/SmartImage'
import CaseStudyModal from './CaseStudyModal'

export default function SelectedWork() {
  const { lang, t } = useLanguage()
  const studies = getCaseStudies(lang)
  const [selectedStudyId, setSelectedStudyId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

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
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t.work.eyebrow}
            title={t.work.title}
            description={t.work.description}
          />
          <p className="text-sm text-muted">
            {studies.length} {t.work.counterSuffix}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {studies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-surface text-left transition-colors duration-300 hover:border-white/25 ${study.bentoClass}`}
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                <SmartImage
                  src={study.image}
                  alt={`${study.client} preview`}
                  fallback={study.fallback}
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/15 transition-opacity duration-300 group-hover:via-ink/50"
              />

              <div className="relative z-20 flex items-center justify-between gap-3 p-5 sm:p-6">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-ink/75 px-3 py-1 text-[11px] font-medium tracking-wide text-fg/90 backdrop-blur-md">
                  {study.isConcept ? t.work.demoBadge : t.work.clientBadge}
                </span>

                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-lime/55 bg-ink/85 px-3.5 py-1.5 text-xs font-semibold text-lime backdrop-blur-md transition-colors hover:bg-lime hover:text-ink"
                  >
                    <span>{t.work.livePreview}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="relative z-10 flex w-full items-end justify-between gap-4 p-6 pt-12 sm:p-8 sm:pt-16">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-muted">
                    <span className="rounded-full border border-white/15 bg-ink/70 px-2.5 py-0.5 text-fg backdrop-blur-sm">
                      {study.year}
                    </span>
                    <span className="text-fg/85">{study.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                    <button
                      type="button"
                      onClick={() => handleOpenStudy(study)}
                      aria-label={`${t.work.openStudyAria} ${study.client}`}
                      className="text-left transition-colors group-hover:text-lime cursor-pointer after:absolute after:inset-0 after:z-10"
                    >
                      {study.client}
                    </button>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm text-muted sm:text-base">
                    {study.tagline}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-ink/80 text-fg backdrop-blur-md transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
                >
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-6 group-hover:-translate-y-6 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                  <ArrowUpRight className="absolute h-5 w-5 -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>

      <CaseStudyModal
        study={selectedStudy}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  )
}
