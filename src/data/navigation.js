import { SITE_CONFIG } from '../config/site'

const NAV_ITEMS = {
  id: [
    { label: 'Showcase', href: '#work', id: 'work' },
    { label: 'Layanan', href: '#services', id: 'services' },
    { label: 'Proses', href: '#process', id: 'process' },
    { label: 'Harga', href: '#pricing', id: 'pricing' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
  ],
  en: [
    { label: 'Showcase', href: '#work', id: 'work' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Pricing', href: '#pricing', id: 'pricing' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
  ],
}

export const NAV_SECTION_IDS = ['top', 'work', 'services', 'process', 'pricing', 'faq']

export function getNavLinks(lang = 'id') {
  return NAV_ITEMS[lang] || NAV_ITEMS.id
}

export const SOCIAL_ITEMS = SITE_CONFIG.social
export const STUDIO_EMAIL = SITE_CONFIG.email
