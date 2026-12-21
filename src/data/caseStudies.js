/**
 * Skema Data Showcase Proyek (`src/data/caseStudies.js`)
 * ------------------------------------------------------
 * Untuk menambah atau memperbarui contoh website showcase:
 * 1. Simpan screenshot cover di `public/images/work/<slug>/cover.webp`
 *    (Rekomendasi untuk efek hover auto-scroll: lebar 1200px, tinggi ~2000px)
 * 2. Tambahkan/edit item pada array `SHOWCASE_ITEMS` di bawah ini:
 *    - id: string unik (slug)
 *    - year: string tahun (contoh: '2026')
 *    - displayDomain: domain ringkas untuk address bar browser mockup
 *    - liveUrl: URL live preview aktif (tombol Live Preview & iframe interaktif otomatis aktif)
 *    - image: path gambar dari folder `public/`
 *    - fallback: CSS gradient fallback jika gambar gagal dimuat
 *    - scrollablePreview: true jika screenshot berupa halaman panjang (mengaktifkan hover auto-scroll)
 *    - isConcept: true = badge "Demo Showcase", false = badge "Proyek Klien"
 *    - servicePreset: 'landing-page' | 'company-profile' | 'online-store' | 'custom-website'
 *    - idContent / enContent: teks bilingual (client, category, tagline, highlights, challenge, solution, deliverables, metrics)
 */

const SHOWCASE_FILTERS_BY_LANG = {
  id: [
    { id: 'all', label: 'Semua' },
    { id: 'landing-page', label: 'Landing Page' },
    { id: 'company-profile', label: 'Company Profile' },
    { id: 'online-store', label: 'Toko Online' },
    { id: 'custom-website', label: 'Custom Web' },
  ],
  en: [
    { id: 'all', label: 'All' },
    { id: 'landing-page', label: 'Landing Page' },
    { id: 'company-profile', label: 'Company Profile' },
    { id: 'online-store', label: 'Online Store' },
    { id: 'custom-website', label: 'Custom Web' },
  ],
}

export const SHOWCASE_ITEMS = [
  {
    id: 'lintas-khatulistiwa',
    year: '2026',
    displayDomain: 'lintas-khatulistiwa.pages.dev',
    liveUrl: 'https://lintas-khatulistiwa.pages.dev/',
    image: '/images/work/lintas-khatulistiwa/cover.webp',
    fallback:
      'radial-gradient(circle at 28% 24%, rgba(18, 165, 184, 0.35), transparent 55%), radial-gradient(circle at 75% 80%, rgba(255, 183, 3, 0.22), transparent 50%), linear-gradient(135deg, #0A2538 0%, #0A0A0C 100%)',
    scrollablePreview: true,
    isConcept: true,
    servicePreset: 'landing-page',
    idContent: {
      client: 'Lintas Khatulistiwa',
      category: 'Landing Page · Travel & Wisata',
      tagline:
        'Landing page agen perjalanan dengan kurasi 8 destinasi Indonesia, kalkulator peserta, mode gelap/terang, dan pesan langsung via WhatsApp.',
      highlights: ['Filter & Sort Destinasi', 'Kalkulator Harga', 'Order WhatsApp'],
      challenge:
        'Bisnis travel sering kehilangan calon wisatawan karena informasi paket tersebar di chat atau brosur statis, sehingga calon pelanggan kesulitan membandingkan destinasi dan estimasi biaya.',
      solution:
        'Kami membangun landing page satu halaman yang sangat ringan dengan pencarian & filter destinasi, modal detail paket lengkap dengan stepper jumlah peserta dan hitung total otomatis, lalu langsung terhubung ke WhatsApp.',
      deliverables: [
        'Landing Page Konversi Cepat',
        'Pencarian, Filter & Urutkan Destinasi',
        'Modal Detail + Kalkulator Jumlah Peserta',
        'Integrasi Pemesanan WhatsApp Otomatis',
        'Mode Gelap & Terang + Responsif Penuh',
      ],
      metrics: [
        { value: '8', label: 'Destinasi terkurasi' },
        { value: '0-Delay', label: 'Akses super ringan' },
        { value: '1 Klik', label: 'Pesan via WhatsApp' },
      ],
    },
    enContent: {
      client: 'Lintas Khatulistiwa',
      category: 'Landing Page · Travel Agency',
      tagline:
        'Conversion-focused travel landing page featuring 8 curated Indonesian destinations, live participant price calculator, dark/light mode, and WhatsApp booking.',
      highlights: ['Search & Filters', 'Price Calculator', 'WhatsApp Booking'],
      challenge:
        'Travel operators often lose leads when trip packages live inside scattered chat threads or static brochures, making it hard for travelers to compare options and estimate total costs.',
      solution:
        'We engineered a lightweight single-page showcase with instant destination search, category filters, interactive trip modal with participant stepper and live price calculation, plus formatted WhatsApp booking.',
      deliverables: [
        'Conversion-Focused Landing Page',
        'Destination Search, Filter & Sorting',
        'Detail Modal + Live Total Calculator',
        'Pre-Filled WhatsApp Booking Flow',
        'Dark/Light Theme & Full Responsiveness',
      ],
      metrics: [
        { value: '8', label: 'Curated destinations' },
        { value: 'Zero-Lag', label: 'Ultra-fast load' },
        { value: '1 Click', label: 'WhatsApp booking' },
      ],
    },
  },
  {
    id: 'rumah-santai-mama',
    year: '2026',
    displayDomain: 'rumah-santai-mama.pages.dev',
    liveUrl: 'https://rumah-santai-mama.pages.dev/',
    image: '/images/work/rumah-santai-mama/cover.webp',
    fallback:
      'radial-gradient(circle at 30% 20%, rgba(139, 30, 30, 0.34), transparent 55%), radial-gradient(circle at 80% 75%, rgba(201, 154, 73, 0.24), transparent 50%), linear-gradient(135deg, #211514 0%, #0A0A0C 100%)',
    scrollablePreview: true,
    isConcept: true,
    servicePreset: 'online-store',
    idContent: {
      client: 'Rumah Santai Mama',
      category: 'Toko Online · Bistro & Kuliner',
      tagline:
        'Website bistro Nusantara dengan katalog menu interaktif, keranjang belanja, validasi kode promo, reservasi meja, dan checkout WhatsApp.',
      highlights: ['Katalog & Keranjang', 'Kode Promo Live', 'Reservasi Meja'],
      challenge:
        'Usaha kuliner dan restoran keluarga ingin tampil berkelas secara online sekaligus memudahkan pelanggan melihat menu, menghitung total pesanan, dan booking meja tanpa perlu login rumit.',
      solution:
        'Kami merancang website editorial bernuansa hangat dengan halaman Order (filter kategori, keranjang slide-over, kode promo SANTAI10/MAMA15), halaman Reservasi Meja cerdas, serta ringkasan checkout otomatis ke WhatsApp.',
      deliverables: [
        'Halaman Utama Editorial & Galeri Suasana',
        'Katalog Menu Interaktif + Pencarian',
        'Keranjang Belanja & Validasi Kode Promo',
        'Form Reservasi Meja (Slot Jam & Tamu)',
        'Checkout Terstruktur ke WhatsApp',
      ],
      metrics: [
        { value: '14+', label: 'Menu interaktif' },
        { value: '3 Alur', label: 'Dine-in, Takeaway, Delivery' },
        { value: 'Promo', label: 'Validasi diskon live' },
      ],
    },
    enContent: {
      client: 'Rumah Santai Mama',
      category: 'Online Store · Nusantara Bistro',
      tagline:
        'Editorial bistro storefront featuring interactive menu catalog, persistent cart drawer, live promo codes, smart table reservation, and WhatsApp checkout.',
      highlights: ['Menu & Cart Drawer', 'Live Promo Codes', 'Table Reservation'],
      challenge:
        'Family restaurants need an elevated online presence that lets guests browse dishes, calculate order totals with discounts, and reserve tables smoothly without creating an account.',
      solution:
        'We built a warm editorial website pairing an interactive ordering flow (category tabs, persistent cart drawer, live promo validation) with a smart table reservation form and structured WhatsApp checkout.',
      deliverables: [
        'Editorial Landing & Ambience Gallery',
        'Interactive Menu Catalog & Search',
        'Persistent Cart Drawer & Promo Engine',
        'Smart Table Reservation Flow',
        'Structured WhatsApp Order Summary',
      ],
      metrics: [
        { value: '14+', label: 'Interactive menu items' },
        { value: '3 Modes', label: 'Dine-in, Takeaway, Delivery' },
        { value: 'Live', label: 'Promo code engine' },
      ],
    },
  },
  {
    id: 'sdit-ululalbab',
    year: '2026',
    displayDomain: 'hababaa-end.github.io/web-sdit-ululalbab',
    liveUrl: 'https://hababaa-end.github.io/web-sdit-ululalbab/',
    image: '/images/work/sdit-ululalbab/cover.webp',
    fallback:
      'radial-gradient(circle at 25% 30%, rgba(234, 88, 12, 0.32), transparent 55%), radial-gradient(circle at 78% 70%, rgba(254, 240, 138, 0.18), transparent 50%), linear-gradient(135deg, #1F1510 0%, #0A0A0C 100%)',
    scrollablePreview: true,
    isConcept: true,
    servicePreset: 'company-profile',
    idContent: {
      client: 'SDIT Ulul Albab',
      category: 'Company Profile · Institusi Pendidikan',
      tagline:
        'Website company profile 3 halaman (Beranda, Profil & Struktur, Info PPDB) dengan tampilan hangat, ringan di HP, dan alur kontak admin via WhatsApp.',
      highlights: ['3 Halaman Lengkap', 'Bagan Struktur', 'Info PPDB & WA'],
      challenge:
        'Calon orang tua murid mayoritas membuka informasi sekolah lewat HP dari link WhatsApp. Sekolah membutuhkan profil resmi yang hangat, mudah dibaca, dan praktis diperbarui tanpa sistem rumit.',
      solution:
        'Kami menyusun website hybrid 3 halaman (Beranda, Profil & Struktur Organisasi, serta PPDB) dengan data terpusat yang mudah diedit, animasi halus 60fps, dan tombol konsultasi admin langsung ke WhatsApp.',
      deliverables: [
        'Website Multi-Halaman (Beranda, Profil, PPDB)',
        'Bagan Pimpinan & Grid Dewan Guru Responsif',
        'Showcase Program Unggulan & Galeri Kegiatan',
        'Alur Informasi & Jadwal PPDB + WhatsApp',
        'Data Terpusat Mudah Diperbarui',
      ],
      metrics: [
        { value: '3 Hal.', label: 'Beranda, Profil & PPDB' },
        { value: '60fps', label: 'Animasi ringan di HP' },
        { value: '1 File', label: 'Pusat edit data sekolah' },
      ],
    },
    enContent: {
      client: 'SDIT Ulul Albab',
      category: 'Company Profile · Education',
      tagline:
        'Warm 3-page institutional profile (Home, School Profile & Organization, Admissions) crafted for mobile-first parents with instant WhatsApp inquiry.',
      highlights: ['3 Complete Pages', 'Org Chart & Staff', 'Admissions + WA'],
      challenge:
        'Prospective parents mostly open school links on mobile via WhatsApp. The school needed a trustworthy, warm web presence that showcases programs clearly and stays easy to maintain.',
      solution:
        'We designed a crisp 3-page site (Home, Profile & Leadership Structure, and Admissions) backed by a single easy-to-edit data file, lightweight 60fps animations, and direct WhatsApp admin buttons.',
      deliverables: [
        'Multi-Page Site (Home, Profile, Admissions)',
        'Responsive Leadership Chart & Staff Grid',
        'Programs & Campus Gallery Showcase',
        'Admissions Timeline & WhatsApp CTA',
        'Centralized Easy-to-Update Data',
      ],
      metrics: [
        { value: '3 Pages', label: 'Home, Profile & Admissions' },
        { value: '60fps', label: 'Mobile-friendly motion' },
        { value: '1 File', label: 'Centralized content config' },
      ],
    },
  },
  {
    id: 'stockify',
    year: '2026',
    displayDomain: 'stockify-self.vercel.app',
    liveUrl: 'https://stockify-self.vercel.app/',
    image: '/images/work/stockify/cover.webp',
    fallback:
      'radial-gradient(circle at 70% 25%, rgba(234, 138, 88, 0.28), transparent 50%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.2), transparent 50%), linear-gradient(135deg, #141418 0%, #0A0A0C 100%)',
    scrollablePreview: false,
    isConcept: true,
    servicePreset: 'custom-website',
    idContent: {
      client: 'Stockify — Warehouse OS',
      category: 'Custom Website · Web App Inventaris',
      tagline:
        'Aplikasi web manajemen stok gudang full-stack dengan dashboard real-time, pencatatan barang masuk/keluar, hak akses admin & staff, dan ekspor laporan.',
      highlights: ['Full-Stack Web App', 'Role Admin & Staff', 'Ekspor Excel/CSV'],
      challenge:
        'Tim gudang dan bisnis kecil sering mengalami selisih stok saat masih mencatat manual di spreadsheet terpisah tanpa kontrol peran dan riwayat pergerakan barang yang jelas.',
      solution:
        'Kami membangun aplikasi web kustom React + Express + PostgreSQL lengkap dengan login demo 1-klik, grafik aktivitas 7 hari, peringatan stok menipis, audit barang masuk/keluar, serta ekspor laporan ke Excel & CSV.',
      deliverables: [
        'Dashboard KPI & Grafik Aktivitas 7 Hari',
        'Manajemen Produk, Kategori & Stok Masuk/Keluar',
        'Sistem Autentikasi & Peran (Admin / Staff)',
        'Riwayat Audit & Laporan Valuasi Persediaan',
        'Ekspor Data ke Excel & CSV + Akun Demo',
      ],
      metrics: [
        { value: 'Full-Stack', label: 'React + Express + SQL' },
        { value: 'RBAC', label: 'Kontrol Admin & Staff' },
        { value: '1-Klik', label: 'Akun demo langsung coba' },
      ],
    },
    enContent: {
      client: 'Stockify — Warehouse OS',
      category: 'Custom Website · Inventory Web App',
      tagline:
        'Full-stack inventory management web app with live dashboard, stock in/out audit trails, role-based access control, and Excel/CSV report exports.',
      highlights: ['Full-Stack Web App', 'Admin & Staff Roles', 'Excel/CSV Export'],
      challenge:
        'Small warehouses and growing teams struggle with stock discrepancies when tracking inventory across disconnected spreadsheets without role permissions or movement audit logs.',
      solution:
        'We engineered a custom React + Express + PostgreSQL web app with 1-click demo login, 7-day movement charts, low-stock alerts, atomic stock in/out logging, and dependency-free Excel & CSV reporting.',
      deliverables: [
        'Live KPI Dashboard & 7-Day Activity Chart',
        'Product, Category & Stock In/Out Management',
        'JWT Auth & Role Permissions (Admin / Staff)',
        'Movement Audit Trail & Valuation Reports',
        'Excel/CSV Export + Instant Demo Accounts',
      ],
      metrics: [
        { value: 'Full-Stack', label: 'React + Express + SQL' },
        { value: 'RBAC', label: 'Admin & Staff roles' },
        { value: '1-Click', label: 'Built-in demo login' },
      ],
    },
  },
]

export function getShowcaseFilters(lang = 'id') {
  return SHOWCASE_FILTERS_BY_LANG[lang] || SHOWCASE_FILTERS_BY_LANG.id
}

export function getCaseStudies(lang = 'id') {
  return SHOWCASE_ITEMS.map((item) => {
    const localized = lang === 'en' ? item.enContent : item.idContent
    return {
      id: item.id,
      year: item.year,
      displayDomain: item.displayDomain,
      liveUrl: item.liveUrl,
      image: item.image,
      fallback: item.fallback,
      scrollablePreview: item.scrollablePreview,
      isConcept: item.isConcept,
      servicePreset: item.servicePreset,
      ...localized,
    }
  })
}
