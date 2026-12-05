import { classifieds, mainStack, profile, projects, timeline } from '../../data/portfolio'

export interface KnowledgeEntry {
  keywords: string[]
  answer: string
}

const work = timeline.find((t) => t.kind === 'work')
const study = timeline.find((t) => t.kind === 'education')

// Base de conocimiento del bot, armada a partir de data/portfolio.ts
// para que nunca quede desincronizada con lo que muestra el sitio.
export const knowledge: KnowledgeEntry[] = [
  {
    keywords: ['stack', 'tecnologia', 'tecnologias', 'technologies', 'tech', 'lenguajes', 'languages', 'framework', 'herramientas', 'tools'],
    answer: `Main stack: ${mainStack.map((s) => `${s.name} (${s.note})`).join(', ')}. Plus Docker for local environments and Cloudflare/Vercel for delivery.`,
  },
  {
    keywords: ['experiencia', 'experience', 'trabajo', 'trabajas', 'work', 'job', 'municipio', 'lanus', 'empresa', 'company', 'equipo', 'team'],
    answer: work
      ? `${work.title} at ${work.org} (${work.period}). ${work.bullets.join(' ')}`
      : 'Ask me about his experience in the public sector.',
  },
  {
    keywords: ['estudios', 'estudias', 'study', 'studies', 'education', 'utn', 'universidad', 'university', 'tecnicatura', 'degree', 'carrera'],
    answer: study ? `${study.title} at ${study.org} (${study.period}).` : 'Education details coming soon.',
  },
  {
    keywords: ['botmaker', 'bot', 'bots', 'chatbot', 'whatsapp', 'ia', 'ai', 'agente', 'agent'],
    answer: classifieds.find((c) => c.id === 'botmaker')!.detail.join(' '),
  },
  {
    keywords: ['docker', 'infra', 'infraestructura', 'infrastructure', 'deploy', 'devops', 'cloudflare', 'vercel'],
    answer: `${classifieds.find((c) => c.id === 'docker')!.detail.join(' ')} Delivery runs on Cloudflare and Vercel.`,
  },
  {
    keywords: ['seguridad', 'security', 'auditoria', 'audit', 'audits', 'headers', 'csp', 'waf'],
    answer: classifieds.find((c) => c.id === 'security')!.detail.join(' '),
  },
  {
    keywords: ['laravel', 'php', 'blade', 'backend', 'api'],
    answer: classifieds.find((c) => c.id === 'php-laravel')!.detail.join(' '),
  },
  {
    keywords: ['proyectos', 'projects', 'portfolio', 'portafolio', 'sitios', 'sites', 'hecho', 'built'],
    answer: `Featured projects: ${projects.map((p) => `${p.title} — ${p.summary}`).join(' | ')}`,
  },
  ...projects.map((p) => ({
    keywords: p.slug.split('-').concat(p.title.toLowerCase().split(/[\s.]+/)).filter((w) => w.length > 2),
    answer: `${p.title} (${p.year}, ${p.role}): ${p.summary} Stack: ${p.stack.join(', ')}.`,
  })),
  {
    keywords: ['disponible', 'available', 'availability', 'contratar', 'hire', 'contacto', 'contact', 'email', 'mail', 'cv', 'curriculum', 'resume'],
    answer: `${profile.available ? 'Yes — currently open to new opportunities.' : 'Not actively looking right now, but happy to talk.'} Email: ${profile.email}. You can also download the CV from this section.`,
  },
]

export const FALLBACK_ANSWER =
  "I don't have that story on file. Try asking about the stack, projects, Botmaker, security audits, experience or education — or write directly by email."

export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9#\s]/g, ' ')
}

export function answerFor(question: string): string {
  const words = new Set(normalize(question).split(/\s+/).filter(Boolean))
  let best: KnowledgeEntry | null = null
  let bestScore = 0
  for (const entry of knowledge) {
    const score = entry.keywords.reduce((acc, k) => acc + (words.has(normalize(k).trim()) ? 1 : 0), 0)
    if (score > bestScore) {
      best = entry
      bestScore = score
    }
  }
  return best?.answer ?? FALLBACK_ANSWER
}
