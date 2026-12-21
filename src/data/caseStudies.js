/**
 * Skema Data Showcase Proyek (`src/data/caseStudies.js`)
 * ------------------------------------------------------
 * Untuk menambah atau memperbarui contoh website showcase:
 * 1. Simpan screenshot cover di `public/images/work/<slug>/cover.webp`
 * 2. Tambahkan/edit item pada array `SHOWCASE_ITEMS` di bawah ini:
 *    - id: string unik (slug)
 *    - year: string tahun (contoh: '2026')
 *    - image: path gambar dari folder `public/` (contoh: '/images/work/kopi-senja/cover.webp')
 *    - fallback: CSS gradient fallback jika gambar gagal dimuat
 *    - bentoClass: kelas grid Tailwind (mengatur proporsi bento grid)
 *    - liveUrl: URL live preview aktif (contoh: 'https://demo-anda.vercel.app').
 *               Jika diisi, tombol "Live Preview" otomatis muncul di kartu & modal.
 *    - isConcept: boolean — true menampilkan badge "Demo Showcase", false menampilkan "Proyek Klien"
 *    - servicePreset: salah satu key layanan ('landing-page' | 'company-profile' | 'online-store' | 'custom-website')
 *    - id / en: teks bilingual (client, category, tagline, challenge, solution, deliverables, metrics)
 */

export const SHOWCASE_ITEMS = [
  {
    id: 'showcase-landing-page',
    year: '2026',
    image: '/images/work/veltrix-ai/cover.webp',
    fallback:
      'radial-gradient(circle at 28% 24%, rgba(99, 102, 241, 0.36), transparent 55%), radial-gradient(circle at 75% 80%, rgba(139, 92, 246, 0.25), transparent 50%), linear-gradient(135deg, #161622 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-[580px]',
    liveUrl: '',
    isConcept: true,
    servicePreset: 'landing-page',
    idContent: {
      client: 'Konsep Landing Page Produk & Jasa',
      category: 'Landing Page · Konversi Cepat',
      tagline:
        'Halaman tunggal fokus promosi dengan alur copywriting tajam, responsif di HP, dan tombol WhatsApp langsung.',
      challenge:
        'Banyak bisnis memasang iklan atau promosi di media sosial tetapi tidak punya halaman khusus yang langsung menjelaskan keunggulan produk dan memudahkan calon pembeli menghubungi admin.',
      solution:
        'Kami menyusun struktur halaman satu layar per pesan: hero yang langsung jelas, keunggulan inti, daftar paket transparan, FAQ singkat, hingga tombol CTA WhatsApp yang selalu mudah dijangkau.',
      deliverables: [
        'Desain Custom 1 Halaman',
        'Optimasi Mobile & Kecepatan Muat',
        'Integrasi Tombol WhatsApp & Form',
        'Struktur SEO Dasar',
        'Setup Domain & Hosting Tahun ke-1',
      ],
      metrics: [
        { value: '3–5 Hari', label: 'Estimasi pengerjaan' },
        { value: '2x', label: 'Kuota revisi' },
        { value: '100%', label: 'Mobile-friendly' },
      ],
    },
    enContent: {
      client: 'Product & Service Landing Page Concept',
      category: 'Landing Page · High Conversion',
      tagline:
        'A focused single-page campaign layout with sharp messaging, mobile-first clarity, and instant WhatsApp conversion.',
      challenge:
        'Many businesses run ads or social promotions without a dedicated page that clearly explains their offer and guides visitors straight to inquiry.',
      solution:
        'We structure each section around one clear message: strong value proposition, key benefits, transparent pricing, concise FAQ, and frictionless WhatsApp & form CTAs.',
      deliverables: [
        'Custom Single-Page Design',
        'Mobile & Speed Optimization',
        'WhatsApp & Lead Form Integration',
        'Foundational SEO Structure',
        'Year-1 Domain & Hosting Setup',
      ],
      metrics: [
        { value: '3–5 Days', label: 'Typical turnaround' },
        { value: '2x', label: 'Revision rounds' },
        { value: '100%', label: 'Mobile-friendly' },
      ],
    },
  },
  {
    id: 'showcase-company-profile',
    year: '2026',
    image: '/images/work/nordic-roast/cover.webp',
    fallback:
      'radial-gradient(circle at 25% 30%, rgba(161, 118, 82, 0.3), transparent 55%), radial-gradient(circle at 78% 70%, rgba(120, 82, 51, 0.2), transparent 50%), linear-gradient(135deg, #171412 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-5 min-h-[300px] lg:min-h-[278px]',
    liveUrl: '',
    isConcept: true,
    servicePreset: 'company-profile',
    idContent: {
      client: 'Konsep Company Profile Bisnis',
      category: 'Company Profile · Multi-Halaman',
      tagline:
        'Website profil perusahaan & UMKM dengan struktur rapi untuk membangun kredibilitas di mata klien dan partner.',
      challenge:
        'Calon klien B2B maupun pelanggan baru sering mengecek website resmi sebelum memutuskan kerja sama. Profil bisnis yang hanya mengandalkan PDF atau media sosial kurang meyakinkan.',
      solution:
        'Kami merancang website multi-halaman (Beranda, Tentang, Layanan, Galeri/Portofolio, Kontak) dengan hierarki tipografi modern, peta lokasi, dan jalur konsultasi cepat.',
      deliverables: [
        'Website Multi-Halaman Rapi',
        'Halaman Layanan & Portofolio',
        'Integrasi Kontak, Peta & WhatsApp',
        'Optimasi SEO Dasar',
        'Setup Domain & Hosting Tahun ke-1',
      ],
      metrics: [
        { value: '1–2 Mgg', label: 'Estimasi pengerjaan' },
        { value: '3x', label: 'Kuota revisi' },
        { value: 'Multi-Page', label: 'Struktur lengkap' },
      ],
    },
    enContent: {
      client: 'Business Company Profile Concept',
      category: 'Company Profile · Multi-Page',
      tagline:
        'A structured multi-page presence designed to build instant credibility with clients, partners, and customers.',
      challenge:
        'Prospective clients often look up a company website before reaching out. Relying solely on social feeds or static decks makes established businesses look smaller than they are.',
      solution:
        'We craft a clean multi-page experience (Home, About, Services, Portfolio, Contact) with modern typography, integrated contact paths, and fast loading across devices.',
      deliverables: [
        'Clean Multi-Page Architecture',
        'Services & Portfolio Showcase',
        'Contact, Map & WhatsApp Integration',
        'Foundational SEO Setup',
        'Year-1 Domain & Hosting Setup',
      ],
      metrics: [
        { value: '1–2 Wks', label: 'Typical turnaround' },
        { value: '3x', label: 'Revision rounds' },
        { value: 'Multi-Page', label: 'Complete structure' },
      ],
    },
  },
  {
    id: 'showcase-online-store',
    year: '2026',
    image: '/images/work/aurelia-botanicals/cover.webp',
    fallback:
      'radial-gradient(circle at 30% 20%, rgba(217, 119, 6, 0.32), transparent 55%), radial-gradient(circle at 80% 75%, rgba(180, 83, 9, 0.2), transparent 50%), linear-gradient(135deg, #1A1410 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-5 min-h-[300px] lg:min-h-[278px]',
    liveUrl: '',
    isConcept: true,
    servicePreset: 'online-store',
    idContent: {
      client: 'Konsep Toko Online & Katalog',
      category: 'Toko Online · E-Commerce',
      tagline:
        'Etalase produk modern dengan detail jelas dan alur pemesanan fleksibel agar pembeli nyaman bertransaksi.',
      challenge:
        'Penjualan lewat chat manual sering membuat admin kewalahan menjawab pertanyaan berulang soal harga, varian, dan foto produk.',
      solution:
        'Kami membangun katalog produk yang rapi dan mudah difilter, lengkap dengan halaman detail produk serta alur pemesanan yang dapat disesuaikan dengan operasional toko Anda.',
      deliverables: [
        'Katalog Produk & Kategori Responsif',
        'Halaman Detail Produk & Varian',
        'Alur Pemesanan / Checkout Fleksibel',
        'Panduan Pengelolaan Produk',
        'Setup Domain & Hosting Tahun ke-1',
      ],
      metrics: [
        { value: '2–4 Mgg', label: 'Estimasi pengerjaan' },
        { value: '5x', label: 'Kuota revisi' },
        { value: 'Fleksibel', label: 'Alur transaksi' },
      ],
    },
    enContent: {
      client: 'Online Store & Catalog Concept',
      category: 'Online Store · E-Commerce',
      tagline:
        'A clean digital storefront with clear product details and flexible ordering tailored to how your store operates.',
      challenge:
        'Managing product inquiries solely through chat creates repetitive back-and-forth on pricing, sizing, and stock availability.',
      solution:
        'We build a responsive product catalog with dedicated product pages and a smooth ordering or checkout workflow matched to your sales process.',
      deliverables: [
        'Responsive Product Catalog & Categories',
        'Detailed Product Pages',
        'Flexible Ordering / Checkout Flow',
        'Store Management Guide',
        'Year-1 Domain & Hosting Setup',
      ],
      metrics: [
        { value: '2–4 Wks', label: 'Typical turnaround' },
        { value: '5x', label: 'Revision rounds' },
        { value: 'Flexible', label: 'Checkout flow' },
      ],
    },
  },
  {
    id: 'showcase-custom-web',
    year: '2026',
    image: '/images/work/pulsepay/cover.webp',
    fallback:
      'radial-gradient(circle at 70% 25%, rgba(212, 255, 63, 0.24), transparent 50%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.2), transparent 50%), linear-gradient(135deg, #111914 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-12 min-h-[320px] lg:min-h-[360px]',
    liveUrl: '',
    isConcept: true,
    servicePreset: 'custom-website',
    idContent: {
      client: 'Konsep Custom Website & Fitur Khusus',
      category: 'Custom Website · Sesuai Alur Bisnis',
      tagline:
        'Website khusus untuk kebutuhan spesifik seperti booking sederhana, web event, portal komunitas, atau kalkulator layanan.',
      challenge:
        'Terkadang template standar tidak mampu mengakomodasi alur bisnis yang unik, seperti formulir pemesanan bertahap, jadwal reservasi, atau halaman interaktif khusus.',
      solution:
        'Kami memetakan kebutuhan fitur dari awal, merancang UI yang intuitif, lalu membangunnya dengan kode modern yang ringan, cepat, dan mudah dikembangkan di kemudian hari.',
      deliverables: [
        'Diskusi & Perancangan Alur Fitur',
        'Desain UI Khusus Sesuai Brand',
        'Pengembangan Clean Code Modern',
        'Pengujian Lintas Perangkat',
        'Pendampingan Launch & Dokumentasi',
      ],
      metrics: [
        { value: '2–4 Mgg', label: 'Estimasi pengerjaan' },
        { value: '5x', label: 'Kuota revisi' },
        { value: 'Custom', label: 'Sesuai kebutuhan' },
      ],
    },
    enContent: {
      client: 'Custom Website & Interactive Concept',
      category: 'Custom Website · Tailored Workflow',
      tagline:
        'Purpose-built websites for specific workflows such as simple booking flows, event portals, community hubs, or interactive tools.',
      challenge:
        'Off-the-shelf templates often fall short when a business needs a tailored booking sequence, custom interactive tool, or specialized event hub.',
      solution:
        'We map out the user flow upfront, design a bespoke interface, and engineer clean modern code that stays fast and easy to extend as you grow.',
      deliverables: [
        'Feature & Workflow Planning',
        'Bespoke UI Design',
        'Clean Modern Front-End Build',
        'Cross-Device Testing',
        'Launch Handover & Guidance',
      ],
      metrics: [
        { value: '2–4 Wks', label: 'Typical turnaround' },
        { value: '5x', label: 'Revision rounds' },
        { value: 'Tailored', label: 'Built to spec' },
      ],
    },
  },
]

export function getCaseStudies(lang = 'id') {
  return SHOWCASE_ITEMS.map((item) => {
    const localized = lang === 'en' ? item.enContent : item.idContent
    return {
      id: item.id,
      year: item.year,
      image: item.image,
      fallback: item.fallback,
      bentoClass: item.bentoClass,
      liveUrl: item.liveUrl,
      isConcept: item.isConcept,
      servicePreset: item.servicePreset,
      ...localized,
    }
  })
}
