import { createContext, useContext } from 'react'

export const LANGUAGE_STORAGE_KEY = 'gridrecto_lang'
export const DEFAULT_LANGUAGE = 'id'
export const SUPPORTED_LANGUAGES = ['id', 'en']

export const LanguageContext = createContext(null)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return ctx
}
