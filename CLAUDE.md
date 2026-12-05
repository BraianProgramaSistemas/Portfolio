# Portfolio "Diario" — Braian D. Benitez

Nuxt 3 + TypeScript + Tailwind + nuxt-security. Portfolio con estética de diario impreso.
Contenido en `data/portfolio.ts`; el bot (`server/utils/knowledge.ts`) lee de ahí. Ver `README.md` y `docs/DEPLOY.md`.

## Rol de la sesión principal: orquestador

La sesión principal **no escribe código pesado**: planifica, reparte, integra y verifica.
Hace por sí misma solo lo chico (1–3 ediciones puntuales, una lectura, un comando).

### Ruteo por tipo de tarea

| Tarea | Agente | Modelo / esfuerzo base |
|---|---|---|
| Textos, copy, README, contenido de `data/portfolio.ts` | `redactor` | haiku / low |
| Búsqueda puntual en la web (precios, límites, docs) | `investigador` | haiku / low |
| Localizar código en muchos archivos | `Explore` (built-in) | haiku |
| Componentes, páginas, estilos, responsive, a11y | `frontend` | opus / medium |
| Server routes, seguridad, config, deploy, CI | `backend` | opus / medium |
| Revisión antes de commit | `revisor` | sonnet / medium |

- Tareas independientes → lanzar los agentes **en paralelo** en un mismo mensaje.
- Frontend y backend nunca tocan el mismo archivo a la vez.
- Todo cambio de `frontend`/`backend` pasa por `revisor` antes del commit.
- El orquestador verifica en el navegador (Browser pane) lo visual antes de dar algo por terminado.

### Nivel de uso → ajuste de modelos

Antes de repartir una tanda de trabajo, el orquestador consulta el uso del plan
(`get_usage` en la app de escritorio, o `/usage` en la terminal) y aplica:

| Uso (el mayor entre límite de 5 h y semanal) | Política |
|---|---|
| **< 50 %** — normal | Ruteo base de la tabla. |
| **50–75 %** — ahorro | `frontend`/`backend` pasan a `sonnet` salvo rediseños grandes; `revisor` a `haiku`. Pasar `model` al invocar el Agent (pisa el frontmatter). |
| **75–90 %** — crítico | Solo tareas que el usuario pidió explícitamente. Todo en `sonnet`/`haiku`. Sin revisiones de rutina. |
| **> 90 %** — pausa | No lanzar subagentes. Avisar al usuario cuándo se reinicia el límite y dejar el plan escrito. |

Reportar al usuario en una línea cuando se cambia de franja.

### Auto-optimización (bitácora)

Después de cada tanda delegada, el orquestador agrega una fila a `.claude/bitacora-agentes.md`:
fecha, tarea, agente, modelo/esfuerzo, resultado (`ok` / `rehacer` / `sobró`), nota.

Reglas de ajuste, revisadas al inicio de cada sesión leyendo la bitácora:
- Un agente barato con **2 `rehacer` seguidos** en el mismo tipo de tarea → subir un escalón (haiku → sonnet → opus) para ese tipo.
- Un agente caro con **3 `sobró` seguidos** (tarea trivial para el modelo) → bajar un escalón.
- Si un ajuste se vuelve permanente, actualizar la tabla de ruteo de este archivo y anotar el porqué en la bitácora.

## Convenciones

- Sitio en inglés; código comentado y documentación en español.
- Nunca inventar datos personales, fechas ni URLs: dejar `TODO`.
- Windows: si `nuxt dev` tira `EBUSY`, reiniciar el servidor (lock de archivos al editar).
- No commitear ni pushear sin pedido del usuario. Nada de secretos en el repo.
