import { useCallback, useEffect, useMemo, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  SUPPORTED_LANGUAGES,
} from './useLanguage'

function readInitialLanguage(initialLang) {
  if (initialLang && SUPPORTED_LANGUAGES.includes(initialLang)) {
    return initialLang
  }

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
      if (stored && SUPPORTED_LANGUAGES.includes(stored)) {
        return stored
      }
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  return DEFAULT_LANGUAGE
}

export function LanguageProvider({ children, initialLang }) {
  const [lang, setLangState] = useState(() => readInitialLanguage(initialLang))

  const setLang = useCallback((nextLang) => {
    if (!SUPPORTED_LANGUAGES.includes(nextLang)) return
    setLangState(nextLang)
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang)
      }
    } catch {
      // Ignore storage write errors
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'id' ? 'en' : 'id')
  }, [lang, setLang])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const copy = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANGUAGE]
    document.documentElement.lang = lang
    document.title = copy.meta.title
  }, [lang])

  const value = useMemo(() => {
    const t = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANGUAGE]
    return {
      lang,
      setLang,
      toggleLang,
      isIndonesian: lang === 'id',
      currency: lang === 'id' ? 'IDR' : 'USD',
      t,
    }
  }, [lang, setLang, toggleLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
