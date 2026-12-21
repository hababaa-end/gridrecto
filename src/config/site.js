export const SITE_CONFIG = {
  name: 'GridRecto',
  shortLogo: 'GRID',
  url: 'https://gridrecto.vercel.app',
  email: 'gridrecto@gmail.com',
  whatsappNumber: '6281511993408',
  whatsappDisplay: '0815-1199-3408',
  features: {
    showTestimonials: false,
  },
  social: [
    { label: 'Instagram', icon: '/images/social/instagram.png' },
    { label: 'Dribbble', icon: '/images/social/dribbble.png' },
    { label: 'LinkedIn', icon: '/images/social/linkedin.png' },
    { label: 'Behance', icon: '/images/social/behance.png' },
  ],
}

export const SHOW_TESTIMONIALS = SITE_CONFIG.features.showTestimonials

export function buildWhatsAppUrl(message = '') {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`
  const trimmed = message.trim()
  if (!trimmed) return base
  return `${base}?text=${encodeURIComponent(trimmed)}`
}

export function getDefaultWhatsAppMessage(lang = 'id') {
  if (lang === 'en') {
    return 'Hi GridRecto, I would like to discuss building a website for my business/project.'
  }
  return 'Halo GridRecto, saya ingin konsultasi pembuatan website untuk bisnis/proyek saya.'
}

export function getPackageWhatsAppMessage({ lang = 'id', packageName, priceLabel }) {
  if (lang === 'en') {
    return `Hi GridRecto, I'm interested in the ${packageName} package (${priceLabel}). Could we discuss the details?`
  }
  return `Halo GridRecto, saya tertarik dengan paket ${packageName} (${priceLabel}). Boleh diskusi lebih lanjut?`
}

export function getShowcaseWhatsAppMessage({ lang = 'id', projectTitle, category }) {
  if (lang === 'en') {
    return `Hi GridRecto, I saw the "${projectTitle}" showcase (${category}) and would like to build a similar website.`
  }
  return `Halo GridRecto, saya melihat showcase "${projectTitle}" (${category}) dan tertarik membuat website serupa.`
}

export function getBookingFallbackWhatsAppMessage({ lang = 'id', values }) {
  const lines =
    lang === 'en'
      ? [
          'Hi GridRecto, I would like to send my project brief:',
          values.name ? `Name: ${values.name}` : null,
          values.email ? `Email: ${values.email}` : null,
          values.whatsapp ? `WhatsApp: ${values.whatsapp}` : null,
          values.company ? `Business/Brand: ${values.company}` : null,
          values.serviceLabel ? `Service: ${values.serviceLabel}` : null,
          values.budgetLabel ? `Budget: ${values.budgetLabel}` : null,
          values.message ? `Details: ${values.message}` : null,
        ]
      : [
          'Halo GridRecto, saya ingin mengirim brief pembuatan website:',
          values.name ? `Nama: ${values.name}` : null,
          values.email ? `Email: ${values.email}` : null,
          values.whatsapp ? `WhatsApp: ${values.whatsapp}` : null,
          values.company ? `Bisnis/Brand: ${values.company}` : null,
          values.serviceLabel ? `Layanan: ${values.serviceLabel}` : null,
          values.budgetLabel ? `Estimasi Paket/Budget: ${values.budgetLabel}` : null,
          values.message ? `Detail Proyek: ${values.message}` : null,
        ]

  return lines.filter(Boolean).join('\n')
}
