const WHY_ITEMS_BY_LANG = {
  id: [
    {
      id: 'turnkey-hosting',
      icon: 'globe',
      title: 'Terima Beres & Gratis Tahun Pertama',
      description:
        'Domain & hosting tahun ke-1 sudah termasuk di semua paket website dan langsung kami bantu setup sampai resmi online.',
    },
    {
      id: 'transparent-pricing',
      icon: 'badge',
      title: 'Harga Transparan & Bersahabat',
      description:
        'Struktur paket jelas sejak awal tanpa biaya tersembunyi, cocok untuk UMKM, personal brand, hingga bisnis yang baru mulai go-digital.',
    },
    {
      id: 'editorial-craft',
      icon: 'layers',
      title: 'Desain Rapi, Bukan Template Pasaran',
      description:
        'Tampilan modern, bersih, cepat diakses, dan nyaman dibuka dari smartphone agar bisnis Anda terlihat lebih meyakinkan.',
    },
    {
      id: 'direct-communication',
      icon: 'message',
      title: 'Komunikasi Langsung & Cepat',
      description:
        'Diskusi santai langsung via WhatsApp tanpa birokrasi berbelit, dengan update progres yang jelas di setiap tahap pengerjaan.',
    },
  ],
  en: [
    {
      id: 'turnkey-hosting',
      icon: 'globe',
      title: 'Turnkey Launch & Free Year-1 Hosting',
      description:
        'Every website package includes free first-year domain & hosting plus complete setup so your site goes live without technical hassle.',
    },
    {
      id: 'transparent-pricing',
      icon: 'badge',
      title: 'Transparent, Accessible Pricing',
      description:
        'Clear starting rates with zero hidden fees—designed to stay accessible for small businesses, solo founders, and growing teams.',
    },
    {
      id: 'editorial-craft',
      icon: 'layers',
      title: 'Bespoke Polish, Never Cookie-Cutter',
      description:
        'Clean, fast-loading layouts tailored for mobile and desktop so your brand earns trust from the very first scroll.',
    },
    {
      id: 'direct-communication',
      icon: 'message',
      title: 'Direct, Fast Communication',
      description:
        'Chat directly via WhatsApp with no agency bureaucracy—clear milestones and straightforward updates from brief to launch.',
    },
  ],
}

export function getWhyItems(lang = 'id') {
  return WHY_ITEMS_BY_LANG[lang] || WHY_ITEMS_BY_LANG.id
}
