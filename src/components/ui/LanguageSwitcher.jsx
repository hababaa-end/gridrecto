import { Globe } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'

const OPTIONS = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
]

export default function LanguageSwitcher({ compact = false, className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.switcherAria}
      className={`inline-flex items-center rounded-full border border-white/20 bg-surface/90 p-0.5 backdrop-blur-md ${className}`}
    >
      {!compact && (
        <span
          aria-hidden="true"
          className="hidden items-center pl-2.5 pr-1 text-muted sm:inline-flex"
        >
          <Globe className="h-3.5 w-3.5" />
        </span>
      )}
      {OPTIONS.map((option) => {
        const isActive = lang === option.code
        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setLang(option.code)}
            className={`rounded-full transition-colors duration-200 cursor-pointer ${
              compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs'
            } ${
              isActive
                ? 'bg-lime text-ink font-semibold shadow-[0_0_16px_-6px_rgba(212,255,63,0.7)]'
                : 'text-muted font-medium hover:text-fg'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
