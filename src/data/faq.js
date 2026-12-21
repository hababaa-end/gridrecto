const FAQ_BY_LANG = {
  id: [
    {
      id: 'payment-terms',
      question: 'Bagaimana sistem pembayarannya?',
      answer:
        'Kami menerapkan sistem DP 50% di awal sebelum pengerjaan dimulai, dan pelunasan 50% setelah website selesai direview dan siap dipublikasikan (live).',
    },
    {
      id: 'domain-hosting',
      question: 'Apakah sudah termasuk domain dan hosting?',
      answer:
        'Ya, seluruh paket pembuatan website sudah termasuk gratis domain & hosting tahun pertama sekaligus dibantu setup sampai online. Untuk tahun ke-2 dan seterusnya, perpanjangan dilakukan per tahun (kami bantu pengingat & prosesnya, atau bisa dikelola sendiri oleh Anda).',
    },
    {
      id: 'revisions',
      question: 'Berapa kali saya bisa meminta revisi?',
      answer:
        'Setiap paket sudah mencakup kuota revisi terstruktur: 2x revisi untuk Landing Page, 3x revisi untuk Company Profile, dan 5x revisi untuk Toko Online / Custom Website.',
    },
    {
      id: 'preparation',
      question: 'Apa saja yang perlu saya siapkan sebelum mulai?',
      answer:
        'Cukup siapkan informasi singkat bisnis Anda, logo (jika sudah ada), foto/produk, serta contoh referensi website yang disukai. Jika belum punya teks yang rapi, kami bisa bantu menyusunnya bersama.',
    },
    {
      id: 'timeline',
      question: 'Berapa lama proses pengerjaan website?',
      answer:
        'Rata-rata 3–5 hari kerja untuk Landing Page, 1–2 minggu untuk Company Profile, dan 2–4 minggu untuk Toko Online / Custom Website (tergantung kelengkapan materi & kompleksitas fitur).',
    },
    {
      id: 'future-updates',
      question: 'Bagaimana jika nanti saya ingin mengubah teks, foto, atau menambah fitur?',
      answer:
        'Anda bisa mengambil Paket Maintenance Bulanan mulai Rp 300.000/bulan agar terima beres, atau meminta update satuan (on-demand) kapan pun dibutuhkan.',
    },
  ],
  en: [
    {
      id: 'payment-terms',
      question: 'How does payment work?',
      answer:
        'We work with a 50% upfront deposit before production starts, and the remaining 50% upon final review right before your website goes live.',
    },
    {
      id: 'domain-hosting',
      question: 'Are domain and hosting included?',
      answer:
        'Yes—every website package includes free first-year domain & hosting plus full launch setup. Starting in year 2, annual renewal applies (we can remind and handle it for you, or hand over direct control).',
    },
    {
      id: 'revisions',
      question: 'How many revision rounds are included?',
      answer:
        'Every package comes with structured revision rounds: 2 revisions for Landing Page, 3 revisions for Company Profile, and 5 revisions for Online Store / Custom Website.',
    },
    {
      id: 'preparation',
      question: 'What do I need to prepare before we start?',
      answer:
        'Just share a brief overview of your business, your logo (if available), photos or product info, and any reference websites you like. If your copy isn’t finalized yet, we can help shape it together.',
    },
    {
      id: 'timeline',
      question: 'How long does it take to build a website?',
      answer:
        'Typical turnaround is 3–5 business days for a Landing Page, 1–2 weeks for a Company Profile, and 2–4 weeks for an Online Store / Custom Website depending on asset readiness and scope.',
    },
    {
      id: 'future-updates',
      question: 'What if I need to update text, photos, or add features later?',
      answer:
        'You can subscribe to a Monthly Care plan starting at $29/mo for hands-off upkeep, or request on-demand updates whenever you need them.',
    },
  ],
}

export function getFaqItems(lang = 'id') {
  return FAQ_BY_LANG[lang] || FAQ_BY_LANG.id
}
