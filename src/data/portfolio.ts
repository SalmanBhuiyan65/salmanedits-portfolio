export interface VideoWorkItem {
  id: string;
  title: string;
  client: string;
  category: 'short-form' | 'long-form';
  niche: string;
  formatLabel: string;
  styleTag: string;
  duration: string;
  embedUrl: string;
  thumbnail: string;
  highlightTag: string;
  description: string;
}

export interface WhyWorkItem {
  id: string;
  title: string;
  subtitle: string;
  quote: string;
  resultBadge: string;
  iconLabel: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
}

export const PORTFOLIO_CONFIG = {
  brand: {
    name: 'SalmanEdits',
    tagline: 'High-Retention Video Editing Studio',
    availability: '2 Retainer Spots Open',
    location: 'Remote • Worldwide',
    email: 'salmanbhuiyanpro@gmail.com',
    whatsappUrl: 'https://wa.me/8801919914266',
    telegramUrl: 'https://t.me/SalmanBhuiyan',
    calComUrl: 'https://cal.com/salman-dlhr1n/30min',
    /** Free Web3Forms access key (get one free at https://web3forms.com) - falls back to mailto if empty */
    web3FormsKey: '',
    socials: {
      youtube: 'https://www.youtube.com/@UnknownGamer65',
      instagram: 'https://www.instagram.com/salmanbhuiyan9_9/',
      x: 'https://x.com/Salman__Edits',
    },
  },

  hero: {
    eyebrow: 'SHORT-FORM & YOUTUBE RETENTION SPECIALIST',
    headlineLine1: 'Edits That Hold',
    headlineHighlight: 'Attention',
    headlineLine2: 'And Print Views.',
    cyclingTargets: ['Shorts & Reels', 'YouTube Documentaries', 'Founder Personal Brands'],
    subheadline:
      'I partner with ambitious YouTubers, founders, and personal brands to turn raw footage into high-retention Shorts, Reels, and long-form videos engineered for watch time.',
    primaryCta: 'Book a Free Discovery Call',
    secondaryCta: 'Watch Showreel',
    showreel: {
      title: 'SalmanEdits — Portfolio Showreel',
      duration: 'SHOWREEL',
      embedUrl: 'https://www.youtube.com/embed/ztzwBmCBLtw?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      posterImage: 'https://i.ytimg.com/vi/ztzwBmCBLtw/maxresdefault.jpg',
    },
  },

  stats: [
    { label: 'Avg. Turnaround', value: '48h', detail: 'Fast, reliable delivery on every cut' },
    { label: 'Formats', value: '9:16 & 16:9', detail: 'Shorts, Reels & Long-Form YouTube' },
    { label: 'Post-Production', value: '4K 60fps', detail: 'Motion graphics, color & SFX' },
    { label: 'Retention Focus', value: '100%', detail: 'Custom hooks & pacing per video' },
  ],

  marqueeCreators: [
    { name: 'PREMIERE PRO', metric: 'NLE Core' },
    { name: 'AFTER EFFECTS', metric: '3D & Motion' },
    { name: 'DAVINCI RESOLVE', metric: 'Color Grade' },
    { name: 'KINETIC CAPTIONS', metric: '9:16 Hooks' },
    { name: 'RETENTION PACING', metric: 'Watch Time' },
    { name: 'SOUND DESIGN', metric: 'SFX & Risers' },
    { name: 'YOUTUBE LONG-FORM', metric: 'Storytelling' },
    { name: 'REELS & SHORTS', metric: 'Vertical Cut' },
  ],

  works: [
    // 7 Short-Form (9:16) Edits
    {
      id: 'sf-1',
      title: 'Short-Form Edit #01 — High-Retention Hook',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Kinetic Captions + SFX',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/n2SPrunLTnY?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/n2SPrunLTnY/oar2.jpg',
      highlightTag: 'Motion + Sound Design',
      description:
        'Fast-paced vertical edit engineered with an immediate visual hook, crisp kinetic captions, and rhythmic sound design.',
    },
    {
      id: 'sf-2',
      title: 'Short-Form Edit #02 — Dynamic Pacing',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Retention Cut',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/g6ClXRxATYM?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/g6ClXRxATYM/oar2.jpg',
      highlightTag: 'Pattern Interrupts',
      description:
        'Tightly paced vertical cut with punch-ins, visual callouts, and beat-synced transitions to maximize completion rate.',
    },
    {
      id: 'sf-3',
      title: 'Short-Form Edit #03 — Motion & Callouts',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: '3D UI + Captions',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/ZPLXTLi-A3Y?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/ZPLXTLi-A3Y/oar2.jpg',
      highlightTag: 'Visual Storytelling',
      description:
        'Layered motion graphics and clean typography designed to keep viewers locked in from the first frame.',
    },
    {
      id: 'sf-4',
      title: 'Short-Form Edit #04 — Punchy Cut & Grade',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Color + SFX',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/EJ_rNnwR9So?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/EJ_rNnwR9So/oar2.jpg',
      highlightTag: 'Audio-Visual Sync',
      description:
        'Clean color grade paired with tactile sound effects and zero dead air for maximum replay value.',
    },
    {
      id: 'sf-5',
      title: 'Short-Form Edit #05 — Creator Retention Cut',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Fast Pacing',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/NQ0NnYB7g4o?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/NQ0NnYB7g4o/oar2.jpg',
      highlightTag: 'Hook Architecture',
      description:
        'Built for mobile-first feeds with bold focal framing, animated captions, and smooth speed ramps.',
    },
    {
      id: 'sf-6',
      title: 'Short-Form Edit #06 — Visual Hook & Flow',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Motion Graphics',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/ayhgv70QVYE?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/ayhgv70QVYE/oar2.jpg',
      highlightTag: 'Kinetic Type',
      description:
        'High-energy vertical edit combining smooth keyframed motion with crisp vocal clarity.',
    },
    {
      id: 'sf-7',
      title: 'Short-Form Edit #07 — Polished Vertical Reel',
      client: 'Short-Form (9:16)',
      category: 'short-form',
      niche: 'Reels / Shorts',
      formatLabel: '9:16 SHORT',
      styleTag: 'Full Post-Prod',
      duration: 'SHORT',
      embedUrl: 'https://www.youtube.com/embed/qF_O3LFnv0Y?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/qF_O3LFnv0Y/oar2.jpg',
      highlightTag: 'Retention Focused',
      description:
        'End-to-end short-form polish with custom risers, clean B-roll inserts, and tight storytelling.',
    },

    // 6 Long-Form (16:9) Edits
    {
      id: 'lf-1',
      title: 'This is the future (SAAS Style)',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'SaaS / Motion',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'SaaS Motion',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/FtggVDETVIU?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/FtggVDETVIU/maxresdefault.jpg',
      highlightTag: 'SaaS UI & Motion',
      description:
        'Sleek SaaS-style visual storytelling with smooth UI motion graphics, clean pacing, and modern sound design.',
    },
    {
      id: 'lf-2',
      title: 'Valorant Fragmovie- Ticking Away',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'Gaming / Montage',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'Beat Sync + VFX',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/9HySlGy4qhw?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/9HySlGy4qhw/sddefault.jpg',
      highlightTag: 'Velocity & VFX',
      description:
        'Frame-accurate beat-synced montage featuring velocity curves, custom transitions, and cinematic color grading.',
    },
    {
      id: 'lf-3',
      title: 'STOP Eating These at Iftar! (Better Choices for Ramadan)',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'YouTube Education',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'Retention Pacing',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/iGmHjeIN8SA?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/iGmHjeIN8SA/maxresdefault.jpg',
      highlightTag: 'Talking-Head + B-Roll',
      description:
        'Engaging educational YouTube edit with structured chapters, clean callout graphics, and B-roll storytelling.',
    },
    {
      id: 'lf-4',
      title: '7 foods you need to start eating',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'YouTube Listicle',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'Story Pacing',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/SI_U25R1M48?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/SI_U25R1M48/maxresdefault.jpg',
      highlightTag: 'Visual B-Roll',
      description:
        'Clean listicle pacing with crisp on-screen titles, smooth transitions, and balanced audio mixing.',
    },
    {
      id: 'lf-5',
      title: 'The Modern Muslim Man Vlog',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'Lifestyle Vlog',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'Vlog Storytelling',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/u3shSAN21po?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/u3shSAN21po/maxresdefault.jpg',
      highlightTag: 'Narrative Flow',
      description:
        'Atmospheric vlog edit combining natural pacing, music swells, and cinematic color treatment.',
    },
    {
      id: 'lf-6',
      title: 'Interstellar (Fan Concept)',
      client: 'Long-Form (16:9)',
      category: 'long-form',
      niche: 'Cinematic Concept',
      formatLabel: '16:9 YOUTUBE',
      styleTag: 'Cinematic Sound',
      duration: '16:9',
      embedUrl: 'https://www.youtube.com/embed/OQpS6c2lV2U?autoplay=1&rel=0&vq=hd1080&modestbranding=1',
      thumbnail: 'https://i.ytimg.com/vi/OQpS6c2lV2U/maxresdefault.jpg',
      highlightTag: 'Film Score + Grade',
      description:
        'Dramatic cinematic fan concept driven by orchestral risers, deep soundscapes, and filmic color grading.',
    },
  ] as VideoWorkItem[],

  beforeAfter: {
    eyebrow: 'THE EDITING DIFFERENCE',
    title: 'Raw Talking Head vs. Final Retention Edit',
    subtitle: 'Drag the interactive slider to compare flat camera footage against a finished SalmanEdits cut.',
    beforeLabel: 'RAW FOOTAGE (UNCUT)',
    afterLabel: 'FINAL EDIT (RETENTION-TUNED)',
    beforeSpecs: [
      'Flat Log profile, no color grade',
      'Dead air, filler words & pauses',
      'Static framing with zero visual hooks',
      'Raw room echo & unmixed audio',
    ],
    afterSpecs: [
      'Cinematic Warm Charcoal & Solar grade',
      'Tight pacing with pattern-interrupts every 2.5s',
      'Custom 3D motion graphics & kinetic captions',
      'Broadcast-level voice isolation + SFX risers',
    ],
    beforeImage: 'https://i.ytimg.com/vi/ztzwBmCBLtw/maxresdefault.jpg',
    afterImage: 'https://i.ytimg.com/vi/ztzwBmCBLtw/maxresdefault.jpg',
  },

  whyWorkWithMe: [
    {
      id: 'why-1',
      title: 'Hook & Retention Architecture',
      subtitle: 'Built for the first 3 seconds',
      quote:
        'Every edit starts by engineering the opening hook — cutting dead air, layering visual pattern-interrupts, and syncing SFX so viewers stay locked past the 30-second mark.',
      resultBadge: 'Retention-First Pacing',
      iconLabel: '01',
    },
    {
      id: 'why-2',
      title: '48-Hour Reliable Turnaround',
      subtitle: 'Zero bottlenecks in your upload schedule',
      quote:
        'Send raw footage via Google Drive or Frame.io and get a polished, review-ready cut within 48 hours — keeping your weekly YouTube and daily Shorts pipeline consistent.',
      resultBadge: '48h Delivery Standard',
      iconLabel: '02',
    },
    {
      id: 'why-3',
      title: 'Full-Stack Post-Production',
      subtitle: 'Motion, Color & Sound in one place',
      quote:
        'No need to hire separate motion designers or audio engineers. Every cut includes custom kinetic captions, 3D UI callouts, color grading, and broadcast-level audio mixing.',
      resultBadge: 'End-to-End Studio',
      iconLabel: '03',
    },
  ] as WhyWorkItem[],

  pricing: [
    {
      id: 'short-form-sprint',
      name: 'Short-Form Engine',
      price: '$1,200',
      cadence: '/month',
      description: 'Built for founders & creators scaling daily Reels, TikToks, and YouTube Shorts.',
      features: [
        '15 high-retention short-form edits / mo',
        'Custom kinetic captions & 3D motion hooks',
        'Full SFX sound design & color grading',
        '48-hour turnaround via dedicated Slack/Frame.io',
        '2 rounds of revisions per video',
      ],
      ctaText: 'Start Short-Form Retainer',
    },
    {
      id: 'full-creator-growth',
      name: 'Full Creator Growth',
      badge: 'MOST POPULAR',
      price: '$2,400',
      cadence: '/month',
      description: 'Complete YouTube + Short-Form post-production partner for serious channels.',
      features: [
        '4 long-form YouTube videos (up to 15 min)',
        '12 repurposed vertical Shorts / Reels',
        'Custom cold-open hooks & retention pacing',
        'Thumbnail concept direction & A/B titles',
        'Priority 24–48h delivery & unlimited revisions',
      ],
      ctaText: 'Claim Growth Spot',
      highlighted: true,
    },
    {
      id: 'custom-project',
      name: 'Single / Launch Sprint',
      price: '$450',
      cadence: '/project',
      description: 'One-off high-impact VSL, SaaS launch trailer, or flagship YouTube documentary.',
      features: [
        '1 flagship edit (up to 12 min or 5-pack Shorts)',
        'Bespoke motion graphics & UI animations',
        'Licensed music + cinematic sound design',
        'Source project files available on request',
        'Dedicated kickoff & strategy call',
      ],
      ctaText: 'Book Single Project',
    },
  ] as PricingTier[],

  process: [
    {
      step: '01',
      title: 'Drop Raw Footage',
      description: 'Upload your raw clips to Google Drive or Frame.io with a quick voice note on the goal.',
    },
    {
      step: '02',
      title: 'Retention Architecture',
      description: 'I cut dead air, build a thumb-stopping 3-second hook, and layer motion graphics + SFX.',
    },
    {
      step: '03',
      title: '48h Review & Ship',
      description: 'Review with timestamped comments, polish any tweaks fast, and publish ready-to-scale.',
    },
  ],
};
