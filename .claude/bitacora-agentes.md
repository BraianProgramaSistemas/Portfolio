# Bitácora de agentes

La lee el orquestador al inicio de cada sesión para ajustar el ruteo (ver reglas en `CLAUDE.md`).
Resultado: `ok` (salió bien), `rehacer` (hubo que corregir o repetir), `sobró` (tarea trivial para ese modelo).

| Fecha | Tarea | Agente | Modelo / esfuerzo | Resultado | Nota |
|---|---|---|---|---|---|
| 2026-12-05 | Verificar campos de frontmatter de subagentes | claude-code-guide | (built-in) | ok | Confirmó `effort`, `model`, `memory`, anidado hasta 3 niveles. |
| 2026-12-05 | Investigar hosting y dominio .dev | general-purpose (rol investigador) | haiku / — | ok | 6 respuestas con fuentes; marcó bien lo no verificado (precio .dev en Cloudflare, cláusula comercial de Vercel). Haiku alcanza para investigación. |
| 2026-12-05 | Adaptar a Cloudflare Workers (prerender, CSP con hashes, wrangler, CI) | general-purpose (rol backend) | opus / medium | ok | Verificó ambos builds y wrangler dev sin login. ~6 min. Dejó 2 huecos que vio el revisor (límite del bot en Workers, vars pisadas por deploy). |
| 2026-12-05 | Revisar diff de Workers | general-purpose (rol revisor) | sonnet / medium | ok | Encontró 2 medios + CORS abierto en /api; leyó node_modules para validar el hook. Vale la pena mantener la revisión antes de commit. |
| 2026-12-07 | Investigar Vercel Hobby (WAF, Analytics, Image, headers, .dev) | investigador | haiku / low | ok | ~40 s. Marcó bien lo no confirmado (headers en config.json, precio .dev). |
| 2026-12-07 | Migrar de Cloudflare Workers a Vercel | backend | opus / medium | ok | ~10 min. Encontró bug de Nitro (prerender leía .output/public) y lo corrigió; verificó builds y headers. |
| 2026-12-07 | Revisar migración a Vercel | revisor | sonnet / medium | ok | Sin bloqueantes; 4 menores (doc imprecisa, falta guarda de CSP en CI) arreglados por el orquestador. |

> Nota: en la sesión donde se crearon, los agentes del proyecto no estaban cargados por nombre; se usó `general-purpose` con el mismo modelo/esfuerzo y las reglas de cada `.md`. En sesiones nuevas usar `backend`, `revisor`, etc. directamente.

## Ajustes vigentes

_Ninguno todavía: se usa el ruteo base de `CLAUDE.md`._

## Uso registrado

| Fecha | 5 h | Semanal | Franja |
|---|---|---|---|
| 2026-12-05 | 5 % | 16 % | normal |
| 2026-12-05 (tarde) | 12 % | 17 % | normal |
| 2026-12-07 | 10 % | 20 % | normal |
