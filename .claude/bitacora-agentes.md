# Bitácora de agentes

La lee el orquestador al inicio de cada sesión para ajustar el ruteo (ver reglas en `CLAUDE.md`).
Resultado: `ok` (salió bien), `rehacer` (hubo que corregir o repetir), `sobró` (tarea trivial para ese modelo).

| Fecha | Tarea | Agente | Modelo / esfuerzo | Resultado | Nota |
|---|---|---|---|---|---|
| 2026-12-05 | Verificar campos de frontmatter de subagentes | claude-code-guide | (built-in) | ok | Confirmó `effort`, `model`, `memory`, anidado hasta 3 niveles. |
| 2026-12-05 | Investigar hosting y dominio .dev | general-purpose (rol investigador) | haiku / — | ok | 6 respuestas con fuentes; marcó bien lo no verificado (precio .dev en Cloudflare, cláusula comercial de Vercel). Haiku alcanza para investigación. |

## Ajustes vigentes

_Ninguno todavía: se usa el ruteo base de `CLAUDE.md`._

## Uso registrado

| Fecha | 5 h | Semanal | Franja |
|---|---|---|---|
| 2026-12-05 | 5 % | 16 % | normal |
