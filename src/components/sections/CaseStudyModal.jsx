import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useBooking } from '../../context/useBooking'
import { useLanguage } from '../../context/useLanguage'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import SmartImage from '../ui/SmartImage'

export default function CaseStudyModal({ study, isOpen, onClose }) {
  const { openBooking } = useBooking()
  const { t } = useLanguage()

  const handleSimilarProject = () => {
    const presetService = study?.servicePreset || ''
    onClose()
    openBooking({ service: presetService })
  }

  return (
    <Modal
      isOpen={isOpen ?? Boolean(study)}
      onClose={onClose}
      titleId="case-study-modal-title"
      maxWidthClass="max-w-3xl"
    >
      {study && (
        <div className="clear-both">
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
            <SmartImage
              src={study.image}
              alt={`${study.client} showcase`}
              fallback={study.fallback}
              eager
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent"
            />
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-wider uppercase text-muted">
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-fg">
                {study.year}
              </span>
              <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-lime">
                {study.isConcept ? t.work.demoBadge : t.work.clientBadge}
              </span>
              <span>{study.category}</span>
            </div>

            <h3
              id="case-study-modal-title"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl"
            >
              {study.client}
            </h3>
            <p className="mt-2 text-base text-muted sm:text-lg">{study.tagline}</p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-lime">
                  {t.work.modalChallenge}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-fg/90 sm:text-base">
                  {study.challenge}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-lime">
                  {t.work.modalSolution}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-fg/90 sm:text-base">
                  {study.solution}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-muted">
                {t.work.modalDeliverables}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-ink/70 px-3.5 py-1.5 text-xs font-medium text-fg/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-ink/70 p-5 sm:grid-cols-3 sm:p-6">
              {study.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="font-display text-2xl font-bold text-lime sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="text-xs text-muted sm:text-sm">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">{t.work.modalCtaHint}</p>
              <div className="flex flex-wrap items-center gap-3">
                {study.liveUrl && (
                  <Button
                    variant="outline"
                    size="md"
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {t.work.modalLivePreview}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                <Button variant="primary" size="md" onClick={handleSimilarProject}>
                  {t.work.modalCtaButton}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
