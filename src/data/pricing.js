const WEBSITE_TIERS_BY_LANG = {
  id: [
    {
      id: 'landing-page',
      name: 'Landing Page',
      pricePrefix: 'Mulai dari',
      price: 'Rp 750.000',
      period: '3–5 hari kerja',
      description:
        'Cocok untuk promosi produk, jasa, event, atau campaign iklan yang butuh tayang cepat dan langsung konversi.',
      popular: false,
      budgetValue: 'tier-landing',
      serviceValue: 'landing-page',
      features: [
        '1 halaman fokus konversi & copywriting rapi',
        'Desain responsif nyaman di HP & desktop',
        'Integrasi tombol WhatsApp & form leads',
        'Optimasi SEO dasar & kecepatan muat',
        'Gratis domain & hosting tahun ke-1 + setup',
        '2x sesi revisi terstruktur',
      ],
    },
    {
      id: 'company-profile',
      name: 'Company Profile',
      pricePrefix: 'Mulai dari',
      price: 'Rp 1.600.000',
      period: '1–2 minggu',
      description:
        'Paket paling diminati untuk UMKM, perusahaan, agensi, dan personal brand yang ingin tampil lebih kredibel.',
      popular: true,
      budgetValue: 'tier-compro',
      serviceValue: 'company-profile',
      features: [
        'Multi-halaman (Beranda, Tentang, Layanan, Portofolio, Kontak)',
        'Desain custom modern & responsif penuh',
        'Integrasi WhatsApp, form kontak & peta lokasi',
        'Optimasi SEO dasar untuk pencarian Google',
        'Gratis domain & hosting tahun ke-1 + setup',
        '3x sesi revisi terstruktur',
      ],
    },
    {
      id: 'online-store-custom',
      name: 'Toko Online / Custom Web',
      pricePrefix: 'Mulai dari',
      price: 'Rp 2.900.000',
      period: '2–4 minggu',
      description:
        'Untuk bisnis yang butuh katalog produk & jualan online, atau fitur khusus sesuai alur operasional unik Anda.',
      popular: false,
      budgetValue: 'tier-custom',
      serviceValue: 'online-store',
      features: [
        'Katalog produk / fitur custom sesuai kebutuhan bisnis',
        'Alur pemesanan atau transaksi fleksibel',
        'Optimasi performa, keamanan & SEO dasar',
        'Gratis domain & hosting tahun ke-1 + setup',
        '5x sesi revisi terstruktur',
        'Pendampingan launch & panduan penggunaan',
      ],
    },
  ],
  en: [
    {
      id: 'landing-page',
      name: 'Landing Page',
      pricePrefix: 'From',
      price: '$79',
      period: '3–5 business days',
      description:
        'Ideal for product launches, services, events, or ad campaigns that need a sharp, fast-converting page.',
      popular: false,
      budgetValue: 'tier-landing',
      serviceValue: 'landing-page',
      features: [
        '1 conversion-focused custom landing page',
        'Mobile & desktop responsive layout',
        'WhatsApp CTA & lead form integration',
        'Foundational SEO & fast load tuning',
        'Free year-1 domain & hosting + setup',
        '2 structured revision rounds',
      ],
    },
    {
      id: 'company-profile',
      name: 'Company Profile',
      pricePrefix: 'From',
      price: '$149',
      period: '1–2 weeks',
      description:
        'Our most popular package for businesses, agencies, and personal brands ready to look established online.',
      popular: true,
      budgetValue: 'tier-compro',
      serviceValue: 'company-profile',
      features: [
        'Multi-page (Home, About, Services, Portfolio, Contact)',
        'Custom responsive design tailored to your brand',
        'WhatsApp, contact form & map integration',
        'Foundational SEO setup',
        'Free year-1 domain & hosting + setup',
        '3 structured revision rounds',
      ],
    },
    {
      id: 'online-store-custom',
      name: 'Online Store / Custom Web',
      pricePrefix: 'From',
      price: '$279',
      period: '2–4 weeks',
      description:
        'Built for businesses needing a product catalog & online sales flow, or custom functionality tailored to your workflow.',
      popular: false,
      budgetValue: 'tier-custom',
      serviceValue: 'online-store',
      features: [
        'Product catalog or custom features built to spec',
        'Flexible ordering / checkout workflow',
        'Performance & foundational SEO optimization',
        'Free year-1 domain & hosting + setup',
        '5 structured revision rounds',
        'Launch support & handover guide',
      ],
    },
  ],
}

const MAINTENANCE_TIERS_BY_LANG = {
  id: [
    {
      id: 'basic-care',
      name: 'Basic Care',
      pricePrefix: 'Bulanan',
      price: 'Rp 300.000',
      period: '/bln',
      description:
        'Perawatan rutin agar website selalu aktif, aman, dan kontennya tetap relevan setiap bulan.',
      popular: false,
      budgetValue: 'care-basic',
      serviceValue: 'maintenance',
      features: [
        'Update teks & gambar ringan bulanan',
        'Pengecekan uptime & backup berkala',
        'Perbaikan bug tampilan minor',
        'Dukungan komunikasi via WhatsApp',
      ],
    },
    {
      id: 'growth-care',
      name: 'Growth Care',
      pricePrefix: 'Bulanan',
      price: 'Rp 500.000',
      period: '/bln',
      description:
        'Pilihan terbaik untuk bisnis aktif yang rutin update promo, konten baru, dan ingin performa tetap kencang.',
      popular: true,
      budgetValue: 'care-growth',
      serviceValue: 'maintenance',
      features: [
        'Semua fitur Basic Care',
        'Update konten, banner & katalog lebih rutin',
        'Tambah 1–2 section baru ringan per bulan',
        'Optimasi kecepatan & SEO berkala',
      ],
    },
    {
      id: 'partner-care',
      name: 'Partner Care',
      pricePrefix: 'Bulanan',
      price: 'Rp 700.000',
      period: '/bln',
      description:
        'Pendampingan prioritas untuk website yang terus berkembang dengan kebutuhan penyesuaian berkala.',
      popular: false,
      budgetValue: 'care-partner',
      serviceValue: 'maintenance',
      features: [
        'Semua fitur Growth Care',
        'Penyesuaian fitur minor berkala',
        'Prioritas respon cepat via WhatsApp',
        'Laporan ringkas performa bulanan',
      ],
    },
  ],
  en: [
    {
      id: 'basic-care',
      name: 'Basic Care',
      pricePrefix: 'Monthly',
      price: '$29',
      period: '/mo',
      description:
        'Steady monthly upkeep to keep your website online, backed up, and up to date.',
      popular: false,
      budgetValue: 'care-basic',
      serviceValue: 'maintenance',
      features: [
        'Monthly light text & image updates',
        'Uptime checks & regular backups',
        'Minor visual bug fixes',
        'Direct WhatsApp support',
      ],
    },
    {
      id: 'growth-care',
      name: 'Growth Care',
      pricePrefix: 'Monthly',
      price: '$49',
      period: '/mo',
      description:
        'Best for active businesses updating promotions regularly and keeping speed & SEO sharp.',
      popular: true,
      budgetValue: 'care-growth',
      serviceValue: 'maintenance',
      features: [
        'Everything in Basic Care',
        'More frequent content & promo updates',
        'Add 1–2 light new sections per month',
        'Ongoing speed & SEO tuning',
      ],
    },
    {
      id: 'partner-care',
      name: 'Partner Care',
      pricePrefix: 'Monthly',
      price: '$69',
      period: '/mo',
      description:
        'Priority ongoing support for websites evolving continuously alongside your business.',
      popular: false,
      budgetValue: 'care-partner',
      serviceValue: 'maintenance',
      features: [
        'Everything in Growth Care',
        'Periodic minor feature adjustments',
        'Priority WhatsApp response',
        'Monthly performance summary report',
      ],
    },
  ],
}

const SERVICE_OPTIONS_BY_LANG = {
  id: [
    { value: 'landing-page', label: 'Landing Page' },
    { value: 'company-profile', label: 'Company Profile' },
    { value: 'online-store', label: 'Toko Online' },
    { value: 'custom-website', label: 'Custom Website' },
    { value: 'maintenance', label: 'Maintenance Bulanan' },
  ],
  en: [
    { value: 'landing-page', label: 'Landing Page' },
    { value: 'company-profile', label: 'Company Profile' },
    { value: 'online-store', label: 'Online Store' },
    { value: 'custom-website', label: 'Custom Website' },
    { value: 'maintenance', label: 'Monthly Care' },
  ],
}

const BUDGET_OPTIONS_BY_LANG = {
  id: [
    { value: 'tier-landing', label: 'Mulai Rp 750.000 (Landing Page)' },
    { value: 'tier-compro', label: 'Mulai Rp 1.600.000 (Company Profile)' },
    { value: 'tier-custom', label: 'Mulai Rp 2.900.000 (Toko Online / Custom)' },
    { value: 'care-basic', label: 'Rp 300.000/bln (Basic Care)' },
    { value: 'care-growth', label: 'Rp 500.000/bln (Growth Care)' },
    { value: 'care-partner', label: 'Rp 700.000/bln (Partner Care)' },
    { value: 'budget-discuss', label: 'Diskusi / Custom Budget' },
  ],
  en: [
    { value: 'tier-landing', label: 'From $79 (Landing Page)' },
    { value: 'tier-compro', label: 'From $149 (Company Profile)' },
    { value: 'tier-custom', label: 'From $279 (Online Store / Custom)' },
    { value: 'care-basic', label: '$29/mo (Basic Care)' },
    { value: 'care-growth', label: '$49/mo (Growth Care)' },
    { value: 'care-partner', label: '$69/mo (Partner Care)' },
    { value: 'budget-discuss', label: 'Custom / Let’s Discuss' },
  ],
}

export function getWebsiteTiers(lang = 'id') {
  return WEBSITE_TIERS_BY_LANG[lang] || WEBSITE_TIERS_BY_LANG.id
}

export function getMaintenanceTiers(lang = 'id') {
  return MAINTENANCE_TIERS_BY_LANG[lang] || MAINTENANCE_TIERS_BY_LANG.id
}

export function getServiceOptions(lang = 'id') {
  return SERVICE_OPTIONS_BY_LANG[lang] || SERVICE_OPTIONS_BY_LANG.id
}

export function getBudgetOptions(lang = 'id') {
  return BUDGET_OPTIONS_BY_LANG[lang] || BUDGET_OPTIONS_BY_LANG.id
}
