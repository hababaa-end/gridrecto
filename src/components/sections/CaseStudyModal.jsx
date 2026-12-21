import { useState } from 'react'
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  Globe,
  Loader2,
  Monitor,
  Smartphone,
} from 'lucide-react'
import { useBooking } from '../../context/useBooking'
import { useLanguage } from '../../context/useLanguage'
import { assetUrl } from '../../lib/assetUrl'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

export default function CaseStudyModal({ study, isOpen, onClose }) {
  const { openBooking } = useBooking()
  const { t } = useLanguage()
  const [previewMode, setPreviewMode] = useState('screenshot')
  const [deviceMode, setDeviceMode] = useState('desktop')
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  const handleSimilarProject = () => {
    const presetService = study?.servicePreset || ''
    onClose()
    openBooking({ service: presetService })
  }

  const handleSwitchMode = (nextMode) => {
    setPreviewMode(nextMode)
    if (nextMode === 'interactive') {
      setIframeLoaded(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen ?? Boolean(study)}
      onClose={onClose}
      titleId="case-study-modal-title"
      maxWidthClass="max-w-4xl"
    >
      {study && (
        <div>
          {/* Interactive Browser Preview Stage */}
          <div className="border-b border-white/10 bg-[#0D0D11] px-4 pt-4 pb-4 sm:px-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 pr-12">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-ink p-1">
                <button
                  type="button"
                  aria-pressed={previewMode === 'screenshot'}
                  onClick={() => handleSwitchMode('screenshot')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    previewMode === 'screenshot'
                      ? 'bg-lime text-ink font-semibold'
                      : 'text-muted hover:text-fg'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.work.modalModeScreenshot}</span>
                </button>

                {study.liveUrl && (
                  <button
                    type="button"
                    aria-pressed={previewMode === 'interactive'}
                    onClick={() => handleSwitchMode('interactive')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      previewMode === 'interactive'
                        ? 'bg-lime text-ink font-semibold'
                        : 'text-muted hover:text-fg'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.work.modalModeInteractive}</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {previewMode === 'interactive' && study.liveUrl && (
                  <div className="inline-flex items-center rounded-full border border-white/15 bg-ink p-1">
                    <button
                      type="button"
                      aria-pressed={deviceMode === 'desktop'}
                      onClick={() => setDeviceMode('desktop')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        deviceMode === 'desktop'
                          ? 'bg-white/15 text-fg font-semibold'
                          : 'text-muted hover:text-fg'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.work.modalViewportDesktop}</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={deviceMode === 'mobile'}
                      onClick={() => setDeviceMode('mobile')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        deviceMode === 'mobile'
                          ? 'bg-white/15 text-fg font-semibold'
                          : 'text-muted hover:text-fg'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.work.modalViewportMobile}</span>
                    </button>
                  </div>
                )}

                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-lime/45 bg-lime/10 px-3 py-1.5 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-ink"
                  >
                    <span>{t.work.modalLivePreview}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {previewMode === 'interactive' && study.liveUrl ? (
              <div className="flex flex-col items-center">
                <div
                  className={`relative overflow-hidden border border-white/15 bg-ink transition-all duration-300 ${
                    deviceMode === 'mobile'
                      ? 'h-[540px] w-[390px] max-w-full rounded-[28px] border-[5px] border-white/15 shadow-2xl'
                      : 'h-[440px] w-full rounded-xl sm:h-[500px]'
                  }`}
                >
                  {!iframeLoaded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ink/95 text-sm text-muted">
                      <Loader2 className="h-6 w-6 animate-spin text-lime" aria-hidden="true" />
                      <span>{t.work.modalIframeLoading}</span>
                    </div>
                  )}
                  <iframe
                    src={study.liveUrl}
                    title={`${study.client} live interactive preview`}
                    loading="lazy"
                    onLoad={() => setIframeLoaded(true)}
                    className="h-full w-full bg-white"
                  />
                </div>
                <p className="mt-2.5 text-center text-xs text-muted">{t.work.modalIframeHint}</p>
              </div>
            ) : (
              <div>
                <div
                  className="h-[340px] w-full overflow-y-auto rounded-xl border border-white/10 bg-ink sm:h-[430px]"
                  style={{ background: study.fallback }}
                >
                  {!imgFailed && study.image && (
                    <img
                      src={assetUrl(study.image)}
                      alt={`${study.client} full preview`}
                      onError={() => setImgFailed(true)}
                      className="block h-auto w-full"
                    />
                  )}
                </div>
                <p className="mt-2.5 text-center text-xs text-muted">
                  {t.work.modalScreenshotHint}
                </p>
              </div>
            )}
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
