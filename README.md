# Portfolio "Diario" — Braian D. Benitez

Portfolio personal orientado a ofrecerme como desarrollador.

Nuxt 3 + TypeScript + Tailwind. Portfolio con estética de diario impreso en 4 vistas.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build SSR (Nitro)
```

## Mapa de vistas → archivos

| Vista | Dónde |
|---|---|
| 1. Portada / Plana Mayor | `pages/index.vue` (`#front`), `NewspaperMasthead`, `LiveWorkflowTicker` |
| 2. Proyectos, Clasificados & Crónica | `ProjectDeck` (`#work`), `ClassifiedsAuditBox`, `NewsroomChronicle` |

Piezas a mano alzada reutilizables: `HandArrow`, `HandCheck`, `ClipWindow`, y en `main.css` las clases `.tape`, `.rubber-stamp`, `.halftone`, `.dot-strip`, `.registration-bar`.
| 3. Edición Especial (deep dive) | `pages/proyectos/[slug].vue` |
| 4. Cierre: Timeline + Letters | `CareerTimelineSection`, `LettersToEditor`, `NewsroomBotWidget` |

Todo el contenido vive en **`data/portfolio.ts`** (proyectos, clasificados, timeline, perfil). El bot (`server/utils/knowledge.ts`) arma sus respuestas desde ese mismo archivo, así que nunca queda desincronizado.

## Pendientes antes de publicar (buscá `TODO`)

- `data/portfolio.ts`: email público, GitHub, LinkedIn, fechas exactas, URLs de Portal Lanús y HCD (verificarlas).
- `nuxt.config.ts` → `runtimeConfig.public.githubUser` (o env `NUXT_PUBLIC_GITHUB_USER`). Opcional: `NUXT_GITHUB_TOKEN` para subir el rate limit.
- `public/retrato.jpg` (tu foto) y cambiar `profile.portrait`.
- Capturas reales en `public/projects/*.png|jpg` (reemplazan los SVG de muestra).
- `public/cv-braian-benitez.pdf`.

## Seguridad (Fase 4)

`nuxt-security` emite CSP con nonce + `strict-dynamic`, SRI, HSTS (sólo producción), `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy y Permissions-Policy. `frame-src` se genera desde las URLs de los proyectos. `/api/bot` tiene rate limit (20 req/min por IP).
Después del deploy verificá con securityheaders.com y Mozilla Observatory.

## Deploy

Hosting en Vercel (plan Hobby) con la integración de Git: preview por PR, producción en `main`.
Build local equivalente: `npm run build:vercel`. Pasos, límites y regla WAF en [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Trabajo con agentes

Este repo trae un equipo de subagentes de Claude Code en `.claude/agents/` (redactor, investigador, frontend, backend, revisor).
Las reglas de ruteo, el ajuste por nivel de uso y la bitácora de auto-optimización están en [`CLAUDE.md`](CLAUDE.md).

## Mejoras posibles del bot

Hoy es un recuperador por palabras clave (sin costo, sin API keys, sin alucinaciones). Si más adelante querés respuestas en lenguaje libre, se puede cambiar `server/api/bot.post.ts` para llamar a un LLM usando `knowledge` como contexto, sin tocar el widget.
