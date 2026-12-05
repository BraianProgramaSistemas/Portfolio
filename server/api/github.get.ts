interface WireItem {
  id: string
  type: string
  repo: string
  message: string
  date?: string
}

interface GitHubEvent {
  id: string
  type: string
  repo: { name: string }
  created_at: string
  payload: {
    commits?: { message: string }[]
    action?: string
    ref_type?: string
    pull_request?: { title: string }
    issue?: { title: string }
  }
}

const FALLBACK: WireItem[] = [
  { id: 'f1', type: 'Deploy', repo: 'municipio/portal', message: 'Portal release shipped through Cloudflare' },
  { id: 'f2', type: 'Review', repo: 'municipio/hcd', message: 'Code review on ordinance search filters' },
  { id: 'f3', type: 'Bot', repo: 'botmaker/ciudadano', message: 'New WhatsApp Flow for citizen procedures' },
  { id: 'f4', type: 'Audit', repo: 'infra/headers', message: 'Security headers re-checked on all subdomains' },
]

function describe(e: GitHubEvent): WireItem | null {
  const base = { id: e.id, repo: e.repo.name, date: e.created_at }
  switch (e.type) {
    case 'PushEvent': {
      const msg = e.payload.commits?.at(-1)?.message?.split('\n')[0]
      return { ...base, type: 'Push', message: msg ?? 'Pushed new commits' }
    }
    case 'PullRequestEvent':
      return { ...base, type: `PR ${e.payload.action}`, message: e.payload.pull_request?.title ?? 'Pull request' }
    case 'CreateEvent':
      return { ...base, type: 'Create', message: `New ${e.payload.ref_type}` }
    case 'IssuesEvent':
      return { ...base, type: `Issue ${e.payload.action}`, message: e.payload.issue?.title ?? 'Issue' }
    case 'ReleaseEvent':
      return { ...base, type: 'Release', message: 'Published a new release' }
    default:
      return null
  }
}

// Cacheado 10 min en el servidor: un solo request a GitHub para todos los visitantes.
export default defineCachedEventHandler(
  async () => {
    const { githubToken, public: { githubUser } } = useRuntimeConfig()
    if (!githubUser || githubUser.startsWith('TU_')) {
      return { source: 'fallback' as const, items: FALLBACK }
    }
    try {
      const events = await $fetch<GitHubEvent[]>(
        `https://api.github.com/users/${encodeURIComponent(githubUser)}/events/public?per_page=30`,
        {
          headers: {
            'User-Agent': 'portfolio-newsroom',
            Accept: 'application/vnd.github+json',
            ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
          },
          timeout: 5000,
        },
      )
      const items = events.map(describe).filter((x): x is WireItem => x !== null).slice(0, 5)
      return items.length
        ? { source: 'github' as const, items }
        : { source: 'fallback' as const, items: FALLBACK }
    } catch {
      return { source: 'fallback' as const, items: FALLBACK }
    }
  },
  { maxAge: 600, name: 'github-wire' },
)
