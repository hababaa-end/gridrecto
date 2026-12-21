const SERVICES_BY_LANG = {
  id: [
    {
      id: 'landing-page',
      number: '01',
      title: 'Landing Page',
      summary: 'Halaman tunggal fokus konversi untuk promosi produk, jasa, event, atau campaign iklan.',
      description:
        'Dirancang khusus agar pengunjung langsung paham penawaran Anda dan terdorong menghubungi WhatsApp atau mengisi form. Cepat tayang, ringan dibuka dari HP, dan siap mendukung iklan digital.',
      deliverables: [
        'Desain custom modern fokus konversi',
        'Optimasi tampilan HP & desktop',
        'Integrasi tombol WhatsApp & form leads',
        'Struktur SEO dasar & kecepatan muat',
        'Gratis domain & hosting tahun ke-1 + setup',
      ],
      timeline: '3–5 hari kerja',
    },
    {
      id: 'company-profile',
      number: '02',
      title: 'Company Profile',
      summary:
        'Website profil bisnis multi-halaman untuk meningkatkan kredibilitas perusahaan, UMKM, agensi, maupun personal brand.',
      description:
        'Tampilkan identitas bisnis Anda secara profesional dan meyakinkan. Lengkap dengan struktur navigasi rapi agar calon klien mudah menemukan profil, layanan, portofolio, hingga kontak resmi Anda.',
      deliverables: [
        'Multi-halaman (Beranda, Tentang, Layanan, Portofolio, Kontak)',
        'Desain rapi sesuai karakter brand',
        'Integrasi peta lokasi, WhatsApp & form kontak',
        'Optimasi SEO dasar untuk pencarian Google',
        'Gratis domain & hosting tahun ke-1 + setup',
      ],
      timeline: '1–2 minggu',
    },
    {
      id: 'online-store',
      number: '03',
      title: 'Toko Online',
      summary:
        'Website katalog & penjualan online agar pelanggan bisa melihat produk dan bertransaksi dengan mudah.',
      description:
        'Permudah pembeli menelusuri produk, melihat detail varian dan harga, lalu melakukan pemesanan dengan alur checkout yang fleksibel sesuai kebutuhan operasional toko Anda.',
      deliverables: [
        'Katalog produk & kategori responsif',
        'Halaman detail produk yang informatif',
        'Alur pemesanan / checkout fleksibel sesuai kebutuhan',
        'Setup sampai online & siap jualan',
        'Panduan singkat pengelolaan toko',
      ],
      timeline: '2–4 minggu',
    },
    {
      id: 'custom-website',
      number: '04',
      title: 'Custom Website',
      summary:
        'Website khusus yang dirancang sesuai alur bisnis atau ide spesifik Anda (booking, event, komunitas, dll.).',
      description:
        'Punya kebutuhan website di luar format standar? Kami bantu merancang struktur fitur, tampilan UI khusus, hingga pengembangan clean code yang stabil dan siap dipakai.',
      deliverables: [
        'Diskusi kebutuhan & arsitektur fitur',
        'Desain UI khusus sesuai alur pengguna',
        'Pengembangan clean code modern & responsif',
        'Pengujian lintas perangkat & performa',
        'Pendampingan launch & serah terima akses',
      ],
      timeline: '2–4 minggu',
    },
  ],
  en: [
    {
      id: 'landing-page',
      number: '01',
      title: 'Landing Page',
      summary: 'A conversion-focused single page for product launches, services, events, or ad campaigns.',
      description:
        'Crafted so visitors immediately understand your offer and take action via WhatsApp or inquiry form. Fast turnaround, mobile-first layout, and campaign-ready from day one.',
      deliverables: [
        'Modern conversion-focused custom design',
        'Mobile & desktop responsive layout',
        'WhatsApp CTA & lead form integration',
        'Foundational SEO & speed optimization',
        'Free year-1 domain & hosting setup',
      ],
      timeline: '3–5 business days',
    },
    {
      id: 'company-profile',
      number: '02',
      title: 'Company Profile',
      summary:
        'Multi-page business website to elevate credibility for companies, SMBs, agencies, and personal brands.',
      description:
        'Present your business with studio-grade polish. Clean multi-page navigation makes it effortless for prospective clients to explore your story, services, portfolio, and contact channels.',
      deliverables: [
        'Multi-page structure (Home, About, Services, Portfolio, Contact)',
        'Custom layout aligned with your brand',
        'Integrated map, WhatsApp & contact form',
        'Foundational SEO for search visibility',
        'Free year-1 domain & hosting setup',
      ],
      timeline: '1–2 weeks',
    },
    {
      id: 'online-store',
      number: '03',
      title: 'Online Store',
      summary:
        'Product catalog and e-commerce website so customers can browse and place orders smoothly.',
      description:
        'Make it effortless for shoppers to explore your catalog, inspect product details, and complete orders through a flexible checkout workflow tailored to your business.',
      deliverables: [
        'Responsive product catalog & categories',
        'Clear product detail pages',
        'Flexible ordering / checkout flow',
        'Complete online deployment setup',
        'Quick store management guide',
      ],
      timeline: '2–4 weeks',
    },
    {
      id: 'custom-website',
      number: '04',
      title: 'Custom Website',
      summary:
        'Bespoke websites tailored to your specific workflow or idea (booking, event hub, community portal, etc.).',
      description:
        'Need something beyond standard templates? We collaborate with you on feature planning, bespoke UI design, and clean front-end engineering built for long-term clarity.',
      deliverables: [
        'Requirements & feature architecture',
        'Custom UI tailored to your user flow',
        'Clean, responsive modern code build',
        'Cross-device QA & speed tuning',
        'Launch support & full handover',
      ],
      timeline: '2–4 weeks',
    },
  ],
}

export function getServices(lang = 'id') {
  return SERVICES_BY_LANG[lang] || SERVICES_BY_LANG.id
}
