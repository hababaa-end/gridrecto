const PROCESS_BY_LANG = {
  id: [
    {
      number: '01',
      title: 'Diskusi & Brief',
      duration: 'Hari ke-1',
      description:
        'Obrolan singkat via WhatsApp atau form untuk menyamakan tujuan website, referensi desain, paket yang cocok, serta materi awal (teks, foto, dan logo).',
      outputs: ['Tujuan & ruang lingkup', 'Pilihan paket & jadwal', 'Pengumpulan materi'],
    },
    {
      number: '02',
      title: 'Desain & Struktur',
      duration: 'Hari ke-2–3',
      description:
        'Penyusunan tampilan dan alur halaman agar rapi, enak dibaca di HP maupun desktop, serta selaras dengan karakter brand bisnis Anda.',
      outputs: ['Struktur halaman', 'Arah visual & tipografi', 'Preview tata letak'],
    },
    {
      number: '03',
      title: 'Development & Revisi',
      duration: 'Sesuai Paket',
      description:
        'Pembuatan website secara penuh, pengujian kecepatan & tampilan responsif, serta sesi revisi terstruktur (2–5x sesuai paket) sampai hasilnya pas.',
      outputs: ['Website siap uji', 'Optimasi HP & kecepatan', '2–5x sesi revisi'],
    },
    {
      number: '04',
      title: 'Launch & Serah Terima',
      duration: 'Hari Terakhir',
      description:
        'Setup domain & hosting tahun pertama sampai website resmi online, dilanjutkan serah terima akses penuh dan panduan singkat penggunaan.',
      outputs: ['Domain & hosting aktif', 'Website resmi online', 'Serah terima & panduan'],
    },
  ],
  en: [
    {
      number: '01',
      title: 'Discovery & Brief',
      duration: 'Day 1',
      description:
        'A quick chat via WhatsApp or form to align on your website goals, visual references, package fit, and initial assets (copy, photos, and logo).',
      outputs: ['Goals & scope alignment', 'Package & timeline', 'Asset checklist'],
    },
    {
      number: '02',
      title: 'Design & Structure',
      duration: 'Days 2–3',
      description:
        'We craft the page flow and visual layout so your message reads cleanly across mobile and desktop while reflecting your brand identity.',
      outputs: ['Page architecture', 'Visual & type direction', 'Layout preview'],
    },
    {
      number: '03',
      title: 'Development & Revisions',
      duration: 'Per Package',
      description:
        'Full responsive website development, speed and cross-device QA, plus structured revision rounds (2–5x based on package) until everything feels right.',
      outputs: ['Staging review link', 'Speed & mobile QA', '2–5x revision rounds'],
    },
    {
      number: '04',
      title: 'Launch & Handover',
      duration: 'Final Day',
      description:
        'Year-1 domain & hosting setup so your site goes live smoothly, followed by full access handover and a concise usage guide.',
      outputs: ['Live domain & hosting', 'Production launch', 'Handover & quick guide'],
    },
  ],
}

export function getProcessSteps(lang = 'id') {
  return PROCESS_BY_LANG[lang] || PROCESS_BY_LANG.id
}
