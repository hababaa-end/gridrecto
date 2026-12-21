const METRICS_BY_LANG = {
  id: [
    { value: '3–5 Hari', label: 'Estimasi Landing Page' },
    { value: 'Gratis', label: 'Domain & Hosting Th. ke-1' },
    { value: '100%', label: 'Responsif HP & Desktop' },
    { value: '2–5x', label: 'Garansi Revisi Terstruktur' },
  ],
  en: [
    { value: '3–5 Days', label: 'Landing Page Turnaround' },
    { value: 'Free', label: 'Year-1 Domain & Hosting' },
    { value: '100%', label: 'Mobile & Desktop Responsive' },
    { value: '2–5x', label: 'Structured Revision Rounds' },
  ],
}

export function getMetrics(lang = 'id') {
  return METRICS_BY_LANG[lang] || METRICS_BY_LANG.id
}
