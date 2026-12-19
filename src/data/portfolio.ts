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
  previewVideo?: string;
  thumbnail: string;
  highlightTag: string;
  description: string;
}

export interface ClientTestimonial {
  id: string;
  isLead?: boolean;
  tags: string[];
  pullQuote: string;
  body: string;
  name: string;
  role: string;
  handle: string;
  instagramUrl: string;
  linkedinUrl: string;
  avatar: string;
  avatarClassName?: string;
  initials: string;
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
    fullName: 'Salman Bhuiyan',
    role: 'Founder & Lead Video Editor',
    avatar: './images/salman.webp',
    tagline: 'High-Retention Video Editing Studio',
    availability: '2 Retainer Spots Open',
    location: 'Remote • Worldwide',
    email: 'salmanbhuiyanpro@gmail.com',
    whatsappUrl: 'https://wa.me/8801919914266',
    telegramUrl: 'https://t.me/SalmanBhuiyan',
    calComUrl: 'https://cal.com/salman-dlhr1n/30min',
    /** Free Web3Forms access key (get one free at https://web3forms.com) - falls back to mailto if empty */
    web3FormsKey: 'b9e7d889-4832-4c87-a397-ca4abe5b434a',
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
      previewVideo: './previews/sf-1.mp4',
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
      previewVideo: './previews/sf-2.mp4',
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
      previewVideo: './previews/sf-3.mp4',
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
      previewVideo: './previews/sf-4.mp4',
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
      previewVideo: './previews/lf-1.mp4',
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
      previewVideo: './previews/lf-2.mp4',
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

  clientResults: {
    eyebrow: 'Client Results',
    heading: 'Proven Long-Term Partnerships.',
    credibilityStrip:
      'Trusted by CEOs, Rutgers University faculty, and creators · 3+ year client retention · 30K → 300K+ organic growth',
    testimonials: [
      {
        id: 'mounir-lazzouni',
        isLead: true,
        tags: ['30K → 300K IG Followers', '3-Year Partnership'],
        pullQuote: 'Scaled our Instagram from 30K to 300K—without ever diluting the brand.',
        body: 'Working with Salman over the last three years has been a major driver behind our growth. When we started, my Instagram was at 30K followers—together, we scaled it to 300K. He understands hooks, pacing, and how to turn raw ideas into high-retention Reels, letting me stay focused on running the business while our audience kept compounding.',
        name: 'Mounir Lazzouni',
        role: 'CEO, The Modern Muslim Man Method',
        handle: '@themodernmuslimman',
        instagramUrl: 'https://www.instagram.com/themodernmuslimman/',
        linkedinUrl: 'https://www.linkedin.com/in/mounir-lazzouni-13b66b1bb/',
        avatar: './images/clients/mounir.webp',
        initials: 'ML',
      },
      {
        id: 'rafey-habib',
        tags: ['Academic & Publishing', '3-Year Partnership'],
        pullQuote: 'Modern short-form pacing without sacrificing depth, clarity, or dignity.',
        body: 'Bringing The Quran: A Verse Translation to Instagram Reels demanded a rare level of care, and Salman delivered consistently over three years. Adapting literary and sacred work for a modern digital audience is never simple, yet his edits bring visual polish and rhythm while honoring every nuance of the original text. Thoughtful, meticulous, and dependable.',
        name: 'Dr. Rafey Habib',
        role: 'Professor, Rutgers University · Author, The Quran: A Verse Translation',
        handle: '@thequranaversetranslation',
        instagramUrl: 'https://www.instagram.com/thequranaversetranslation/',
        linkedinUrl: 'https://www.linkedin.com/in/rafey-habib-5488598/',
        avatar: './images/clients/rafey.webp',
        initials: 'RH',
      },
      {
        id: 'hishaam-habib',
        tags: ['Ongoing Client (3+ Years)', 'Food & Lifestyle'],
        pullQuote: 'Zero micromanagement, sharp food visuals, and three years of consistency.',
        body: 'As a business analyst, I pay close attention to execution and reliability—and Salman has been my go-to editor for over three years. For @habibieatshalal, food content lives and dies by pacing and visual appetite appeal. He consistently turns raw restaurant clips into scroll-stopping Reels on schedule, so I never have to chase deadlines or rework edits.',
        name: 'Hishaam Habib',
        role: 'Business Analyst & Food Content Creator',
        handle: '@habibieatshalal',
        instagramUrl: 'https://www.instagram.com/habibieatshalal/',
        linkedinUrl: 'https://www.linkedin.com/in/hishaam-habib-a059a213/',
        avatar: './images/clients/hishaam.webp',
        initials: 'HH',
      },
    ] as ClientTestimonial[],
  },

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

  faqs: [
    {
      question: 'How do I send my raw footage?',
      answer:
        'Simply drop your raw clips into a shared Google Drive folder or Frame.io link along with a quick 60-second voice note or brief on the goal of the video.',
    },
    {
      question: 'Can I start with a single paid test edit before committing to a retainer?',
      answer:
        'Yes! You can book a Single Paid Test Edit first to experience my hook architecture, pacing, motion graphics, and 48-hour turnaround risk-free before locking in a monthly retainer.',
    },
    {
      question: 'How fast is the turnaround time?',
      answer:
        '48 hours on average for Short-Form Reels & Shorts, and 48–72 hours for Long-Form YouTube edits. Priority 24–48h delivery is included on the Full Creator Growth plan.',
    },
    {
      question: 'How do revisions work?',
      answer:
        'Every video includes 2 free rounds of revisions via timestamped Frame.io or Google Drive comments (and unlimited priority revisions on Full Creator Growth).',
    },
    {
      question: 'How do we communicate across timezones?',
      answer:
        'Everything runs async-first via WhatsApp, Telegram, or Slack so US, UK, and international clients never get stuck waiting on meetings.',
    },
  ],
};
