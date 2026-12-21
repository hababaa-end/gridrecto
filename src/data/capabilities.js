const CAPABILITIES_BY_LANG = {
  id: [
    'Landing Page',
    'Company Profile',
    'Toko Online',
    'Custom Website',
    'Desain Responsif',
    'SEO Dasar',
    'Gratis Domain & Hosting',
    'Performa Cepat',
    'Maintenance Web',
  ],
  en: [
    'Landing Page',
    'Company Profile',
    'Online Store',
    'Custom Website',
    'Responsive Design',
    'SEO Foundations',
    'Free Year-1 Hosting',
    'Fast Performance',
    'Web Maintenance',
  ],
}

export function getCapabilities(lang = 'id') {
  return CAPABILITIES_BY_LANG[lang] || CAPABILITIES_BY_LANG.id
}
