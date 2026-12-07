# Notas de entorno (agente backend)

## Entorno
- Windows 10 + Git Bash; Node local 25.x (CI y Vercel: 22). `cross-env` para variables en scripts npm.
- `nuxt build --preset=vercel` NO setea `process.env.NITRO_PRESET` al evaluar nuxt.config: si la config depende
  del preset (provider de imágenes), usar `cross-env NITRO_PRESET=vercel` (script `build:vercel`).
- Puertos: dev por defecto 3000 (lo usa el usuario). Para pruebas: node build en 3005 (`PORT=3005 node
  .output/server/index.mjs`), `nuxt dev --port 3006`. Cerrar con PowerShell
  `Get-CimInstance Win32_Process -Filter "Name='node.exe'"` filtrando CommandLine (`*.output*server*` / `*nuxt*`).
  `Stop-Process` hace salir al comando con código 7 del curl de verificación: es esperado.
- Salida de `nuxt build` trae colores ANSI: filtrar con `cat -v | sed 's/\^\[\[[0-9;]*m//g'`.
- WARN en build sobre `@nuxt/nitro-server/.../cache-driver.js` "could not be resolved": inocuo.
- `npm run typecheck` tarda ~6 s; necesita `@types/node` (si no, `process` en nuxt.config da TS2591).

## Hosting: Vercel Hobby (desde 2026-12-07; antes Cloudflare Workers, descartado)
- Preset `vercel` → `.vercel/output/{config.json,static,functions/__fallback.func}`. Una sola función para todo.
- nuxt-security 2.7 `ssg.exportToPresets` → headers por página en routeRules → rutas `{src:"^/$", headers,
  continue:true}` en config.json. Verificar con node leyendo `.vercel/output/config.json`.
- BUG Nitro 2.x: el prerenderer (preset `nitro-prerender`) resuelve `output.publicDir` a `.output/public` y solo
  pisa `output.dir`. Si existe un build node previo, sirve ese HTML como asset (sin pasar por el renderer):
  `render:html` no corre, `.nuxt/nuxt-security/headers.json` queda `{}` y config.json sale SIN CSP por página.
  Síntoma: "Prerendered 4 routes" (sin los `_payload.json`) y ~7 ms por ruta. Fix en nuxt.config: hook
  `prerender:config` → `config.output.publicDir = nitro.options.output.publicDir`.
- nuxt-security REEMPLAZA `nitro.options.routeRules` en `prerender:done`; para tocarlo usar el hook
  `nuxt-security:prerenderedHeaders`.
- `@vercel/analytics` / `@vercel/speed-insights` (módulos Nuxt): plugins client que hacen `createElement('script')`
  → OK con `strict-dynamic`, sin inline. Dev: scripts debug de va.vercel-scripts.com.
- `@nuxt/image` 2.x funciona con Nuxt 3.21. Provider vercel escribe `images.sizes` en config.json desde `screens`;
  anchos fuera de la lista se redondean al siguiente. ipx en local sirve SVG en `/_ipx/...`.
- `statusMessage` con caracteres no ASCII (en-dash) se corrompe en la línea de estado HTTP: usar ASCII.
