export const CASE_STUDIES = [
  {
    id: 'veltrix-ai',
    client: 'Veltrix AI',
    category: 'Product Design · Web App',
    year: '2026',
    tagline: 'Turning raw enterprise telemetry into clear product decisions in seconds.',
    image: '/images/work/veltrix-ai/cover.webp',
    fallback:
      'radial-gradient(circle at 28% 24%, rgba(99, 102, 241, 0.36), transparent 55%), radial-gradient(circle at 75% 80%, rgba(139, 92, 246, 0.25), transparent 50%), linear-gradient(135deg, #161622 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-[580px]',
    servicePreset: 'Digital Product Design',
    challenge:
      'Veltrix had powerful machine-learning forecasting under the hood, yet new trial teams stalled during onboarding. Dense configuration tables and disconnected charts buried the core product value behind three days of manual setup.',
    solution:
      'We rebuilt the core workspace around progressive disclosure and a guided query canvas that surfaces anomalies on first login. Alongside the interface redesign, we built a tokenized component library shared directly between Figma and React.',
    deliverables: [
      'UX Audit & Onboarding Flow',
      'Web App Interface Design',
      '120+ Component Design System',
      'Interactive Chart Patterns',
      'Micro-interaction Specs',
    ],
    metrics: [
      { value: '+42%', label: 'Trial-to-paid conversion' },
      { value: '-38%', label: 'Time to first insight' },
      { value: '120+', label: 'System components' },
    ],
  },
  {
    id: 'aurelia-botanicals',
    client: 'Aurelia Botanicals',
    category: 'Brand Identity · E-commerce',
    year: '2026',
    tagline: 'An apothecary flagship built around tactile warmth and effortless refills.',
    image: '/images/work/aurelia-botanicals/cover.webp',
    fallback:
      'radial-gradient(circle at 30% 20%, rgba(217, 119, 6, 0.32), transparent 55%), radial-gradient(circle at 80% 75%, rgba(180, 83, 9, 0.2), transparent 50%), linear-gradient(135deg, #1A1410 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-5 min-h-[300px] lg:min-h-[278px]',
    servicePreset: 'Brand Identity Systems',
    challenge:
      'Aurelia had strong repeat orders in retail boutiques, while their online storefront felt generic and clinical. High mobile bounce rates on product pages kept first-time shoppers from building multi-step routines.',
    solution:
      'We refreshed the visual identity with warm editorial typography, sensory ingredient storytelling, and art direction shot in natural shadow. On the storefront, we introduced a two-step routine builder and a friction-free refill checkout.',
    deliverables: [
      'Visual Identity & Typography',
      'Art Direction Guidelines',
      'Custom E-commerce Storefront',
      'Routine Builder UX',
      'Packaging Refresh',
    ],
    metrics: [
      { value: '+68%', label: 'Online revenue growth' },
      { value: '2.4x', label: 'Avg. session duration' },
      { value: '31%', label: 'Repeat customer rate' },
    ],
  },
  {
    id: 'pulsepay',
    client: 'PulsePay',
    category: 'Product Design · Motion',
    year: '2025',
    tagline: 'Instant multi-currency transfers with tactile feedback people trust.',
    image: '/images/work/pulsepay/cover.webp',
    fallback:
      'radial-gradient(circle at 70% 25%, rgba(212, 255, 63, 0.24), transparent 50%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.2), transparent 50%), linear-gradient(135deg, #111914 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-5 min-h-[300px] lg:min-h-[278px]',
    servicePreset: 'Motion & Interaction',
    challenge:
      'Cross-border freelancers hesitated before sending large invoices on PulsePay because exchange fees and settlement timing felt unclear. Support tickets spiked whenever transfers entered verification holds.',
    solution:
      'We designed a transparent fee breakdown and tactile motion states that clarify every step from quote lock to payout confirmation. Clear status transitions replaced ambiguous spinners and gave users real confidence.',
    deliverables: [
      'Mobile App UI Redesign',
      'Motion Language & Prototypes',
      'Live FX Fee Calculator',
      'Transfer Status System',
    ],
    metrics: [
      { value: '4.8★', label: 'App Store rating' },
      { value: '+55%', label: 'Feature adoption' },
      { value: '-27%', label: 'Support ticket volume' },
    ],
  },
  {
    id: 'nordic-roast',
    client: 'Nordic Roast Co.',
    category: 'Branding · Packaging · Motion',
    year: '2025',
    tagline: 'Specialty coffee wholesale and retail identity shaped by quiet Nordic restraint.',
    image: '/images/work/nordic-roast/cover.webp',
    fallback:
      'radial-gradient(circle at 25% 30%, rgba(161, 118, 82, 0.3), transparent 55%), radial-gradient(circle at 78% 70%, rgba(120, 82, 51, 0.2), transparent 50%), linear-gradient(135deg, #171412 0%, #0A0A0C 100%)',
    bentoClass: 'lg:col-span-12 min-h-[320px] lg:min-h-[360px]',
    servicePreset: 'Brand Identity Systems',
    challenge:
      'Expanding from a Copenhagen micro-roastery into European hospitality accounts meant competing with established specialty brands. Their DIY labels and static trade deck undersold the quality of their single-origin lots.',
    solution:
      'We created a modular packaging system using uncoated charcoal stock, color-coded roast bands, and short-form motion loops for launch campaigns. A dedicated wholesale portal made sample ordering effortless for cafe buyers.',
    deliverables: [
      'Brand Identity & Wordmark',
      'Packaging System (12 SKUs)',
      'Campaign Motion Reels',
      'Wholesale Web Portal',
      'Print & Trade Collateral',
    ],
    metrics: [
      { value: '3x', label: 'Wholesale inquiries' },
      { value: '40', label: 'New retail stockists' },
      { value: '+120%', label: 'Social engagement' },
    ],
  },
]
