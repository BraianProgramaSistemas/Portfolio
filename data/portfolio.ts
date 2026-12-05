// ─────────────────────────────────────────────────────────────────────────────
// Única fuente de verdad del contenido. Todo lo marcado con TODO es para que
// lo completes con tus datos reales antes de publicar.
// ─────────────────────────────────────────────────────────────────────────────

export interface ArchTab {
  label: string
  body: string
}

export interface AuditItem {
  item: string
  done: boolean
}

export type CapabilityId = 'docker' | 'laravel' | 'botmaker' | 'security'

export const capabilities: { id: CapabilityId; label: string }[] = [
  { id: 'docker', label: 'Docker' },
  { id: 'laravel', label: 'Laravel Backend' },
  { id: 'botmaker', label: 'Botmaker AI' },
  { id: 'security', label: 'Security Audit' },
]

export interface Project {
  slug: string
  title: string
  kicker: string
  url: string
  image: string
  year: string
  role: string
  summary: string
  stack: string[]
  tabs: ArchTab[]
  /** Cómo aparece cada capacidad en este proyecto (null = no aplica). */
  caps: Record<CapabilityId, string | null>
  report: {
    frontend: string[]
    infra: string[]
    botmaker: string[]
    audit: AuditItem[]
  }
}

export const profile = {
  name: 'Braian D. Benitez',
  role: 'Full-Stack Developer',
  location: 'Lanús, Buenos Aires — AR',
  available: true,
  headline: 'Building Resilient Digital Systems',
  lead:
    'From municipal portals to AI-assisted citizen bots: a year and a half shipping public-sector software in a three-person agile team — Vue & Nuxt on the front, Laravel & C# behind, Docker everywhere, and Cloudflare guarding the gate.',
  email: 'TODO@tu-email.com', // TODO: email de contacto público
  github: 'https://github.com/TODO', // TODO
  linkedin: 'https://www.linkedin.com/in/TODO', // TODO
  cv: '/cv-braian-benitez.pdf', // TODO: copiá tu CV a /public con este nombre
  portrait: '/retrato.svg', // TODO: reemplazá por /retrato.jpg (foto real)
}

export const mainStack = [
  { name: 'Vue', note: 'Composition API · Pinia' },
  { name: 'Nuxt', note: 'SSR · Nitro server routes' },
  { name: 'C#', note: '.NET services & tooling' },
  { name: 'Botmaker', note: 'Code actions · AI agents · WA Flows' },
  { name: 'Laravel', note: 'Blade · Eloquent · REST' },
]

export const projects: Project[] = [
  {
    slug: 'nuevo-portal-lanus',
    title: 'Nuevo Portal Municipio de Lanús',
    kicker: 'Public Sector · Flagship',
    url: 'https://www.lanus.gob.ar', // TODO: verificar URL
    image: '/projects/portal-lanus.svg',
    year: '2025',
    role: 'Frontend lead & infra',
    summary:
      'Redesign of the municipal portal: a fast, accessible front door for procedures, news and services, built to survive traffic spikes on tax-deadline days.',
    stack: ['Nuxt', 'Vue', 'Laravel', 'Docker', 'Cloudflare'],
    tabs: [
      { label: 'Front', body: 'Nuxt SSR with component library shared across municipal sites; lazy-loaded service catalog.' },
      { label: 'Back', body: 'Laravel API feeding news, procedures and service catalog; Blade kept for legacy admin screens.' },
      { label: 'Edge', body: 'Cloudflare in front: caching rules, WAF and TLS everywhere.' },
    ],
    caps: {
      docker: 'Compose stack (app, DB, queue) identical on every dev machine.',
      laravel: 'Versioned API feeding news, procedures and the service catalog.',
      botmaker: 'Citizen bot answers with deep-links into each procedure page.',
      security: 'Cloudflare WAF, rate limiting, HSTS and CSP on every subdomain.',
    },
    report: {
      frontend: [
        'Nuxt 3 + TypeScript, SSR for SEO on procedures and news.',
        'Accessible components (keyboard, contrast, landmarks) reused across municipal sites.',
        'Image pipeline with responsive sizes and lazy loading.',
      ],
      infra: [
        'Local parity with Docker Compose (app, DB, queue).',
        'Laravel API with versioned endpoints and cache layer.',
        'Deploy pipeline from GitHub; tickets tracked internally.',
      ],
      botmaker: [
        'Citizen bot hands off to portal deep-links for each procedure.',
        'Shared content source between portal FAQ and bot answers.',
      ],
      audit: [
        { item: 'HTTPS + HSTS on every subdomain', done: true },
        { item: 'Cloudflare WAF & rate limiting', done: true },
        { item: 'Security headers (CSP, X-Frame-Options)', done: true },
        { item: 'Dependency audit (composer / npm)', done: true },
      ],
    },
  },
  {
    slug: 'hcd-lanus',
    title: 'HCD Lanús',
    kicker: 'Legislative · Transparency',
    url: 'https://www.hcdlanus.gob.ar', // TODO: verificar URL
    image: '/projects/hcd-lanus.svg',
    year: '2025',
    role: 'Full-stack',
    summary:
      'Site for the Honorable Concejo Deliberante: sessions, ordinances and council members, organised so citizens can actually find the document they need.',
    stack: ['Laravel', 'Blade', 'Vue', 'Docker'],
    tabs: [
      { label: 'Front', body: 'Blade layouts with Vue islands for search and filtering of ordinances.' },
      { label: 'Back', body: 'Laravel with document indexing and admin panel for council staff.' },
      { label: 'Edge', body: 'Static assets cached at the edge; PDFs served with long-lived cache headers.' },
    ],
    caps: {
      docker: 'Laravel + MySQL containers mirrored locally for the whole team.',
      laravel: 'Document indexing and a role-based admin panel for council staff.',
      botmaker: 'Bot points people straight to the ordinance PDF they ask for.',
      security: 'Upload MIME validation, role checks and verified backups.',
    },
    report: {
      frontend: [
        'Searchable archive of ordinances and session records.',
        'Vue islands only where interaction is needed — the rest is plain server HTML.',
      ],
      infra: [
        'Laravel + MySQL in Docker, mirrored locally for every dev.',
        'Admin panel with roles for council staff uploads.',
      ],
      botmaker: ['Bot answers "where is ordinance X?" with direct document links.'],
      audit: [
        { item: 'File upload validation & MIME checks', done: true },
        { item: 'Role-based access on admin panel', done: true },
        { item: 'Cloudflare proxy + TLS', done: true },
        { item: 'Backups verified', done: true },
      ],
    },
  },
  {
    slug: 'pintoraconelpie',
    title: 'pintoraconelpie.com.ar',
    kicker: 'Freelance · Art',
    url: 'https://pintoraconelpie.com.ar',
    image: '/projects/pintora.svg',
    year: '2024',
    role: 'Design & development',
    summary:
      'Portfolio and gallery for a mouth-and-foot painter: the artwork is the protagonist, the interface gets out of the way.',
    stack: ['Vue', 'Nuxt', 'Vercel'],
    tabs: [
      { label: 'Front', body: 'Gallery-first layout with zoomable artworks and fast image delivery.' },
      { label: 'Back', body: 'Content managed from simple data files — no CMS to maintain.' },
      { label: 'Edge', body: 'Deployed on Vercel with automatic previews per branch.' },
    ],
    caps: {
      docker: null,
      laravel: null,
      botmaker: null,
      security: 'HTTPS everywhere, security headers and zero third-party trackers.',
    },
    report: {
      frontend: [
        'Gallery optimised for large artwork images.',
        'Responsive layout tuned for mobile visitors from social media.',
      ],
      infra: ['Static generation + CDN; zero servers to patch.'],
      botmaker: ['Not applicable — contact is direct via WhatsApp link.'],
      audit: [
        { item: 'HTTPS by default', done: true },
        { item: 'No third-party trackers', done: true },
        { item: 'Security headers', done: true },
      ],
    },
  },
]

export interface Classified {
  id: string
  title: string
  teaser: string
  detail: string[]
}

export const classifieds: Classified[] = [
  {
    id: 'php-laravel',
    title: 'PHP / Laravel',
    teaser: 'APIs & admin panels wanted. Clean Eloquent, no spaghetti.',
    detail: [
      'REST APIs with form requests, policies and resources.',
      'Blade for server-rendered admin screens; Vue where interaction is needed.',
      'Queues and scheduled jobs for heavy work.',
    ],
  },
  {
    id: 'blade',
    title: 'Blade Templates',
    teaser: 'Legacy views modernised. Components, not copy-paste.',
    detail: [
      'Refactor of duplicated views into Blade components.',
      'Progressive enhancement: HTML first, JS only where it pays.',
    ],
  },
  {
    id: 'docker',
    title: 'Docker Local',
    teaser: '"Works on my machine" — retired. Same stack for everyone.',
    detail: [
      'Docker Compose per project: app, DB, cache, mail catcher.',
      'Onboarding of a new dev in minutes, not days.',
    ],
  },
  {
    id: 'security',
    title: 'Security Audits',
    teaser: 'Headers, WAF, dependencies. Sealed and signed.',
    detail: [
      'Header review (CSP, HSTS, X-Frame-Options, Referrer-Policy).',
      'Cloudflare WAF rules and rate limiting.',
      'composer / npm audit as part of the routine.',
    ],
  },
  {
    id: 'botmaker',
    title: 'Botmaker AI',
    teaser: 'Citizen bots that answer — and hand off when they should.',
    detail: [
      'Code actions in Botmaker for integrations with internal APIs.',
      'AI agents with clear scope and human hand-off.',
      'WhatsApp Flows for structured procedures.',
    ],
  },
]

export interface TimelineEntry {
  period: string
  title: string
  org: string
  kind: 'work' | 'education'
  bullets: string[]
}

export const timeline: TimelineEntry[] = [
  {
    period: '2024 — Present', // TODO: fecha exacta de ingreso
    title: 'Full-Stack Developer · IT / Sistemas',
    org: 'Municipio de Lanús',
    kind: 'work',
    bullets: [
      'Agile team of 3: planning, code review and deploys shared via GitHub.',
      'Internal ticketing for requests from municipal areas.',
      'Infrastructure on Cloudflare and Vercel; local stacks with Docker.',
      'Citizen-facing bots on Botmaker integrated with municipal services.',
    ],
  },
  {
    period: 'In progress', // TODO: años de cursada
    title: 'Tecnicatura Universitaria en Programación',
    org: 'UTN — Universidad Tecnológica Nacional',
    kind: 'education',
    bullets: ['Algorithms, data structures, databases, OOP and software methodology.'],
  },
]
