# Plan de despliegue — Vercel (Hobby)

Fecha: 2026-12-07. Precios y límites cambian: verificalos en el panel de Vercel antes de publicar.

**GitHub (repo privado) → Vercel Hobby (hosting, integración de Git) → dominio `.dev` comprado afuera, DNS apuntando a Vercel.**

## Por qué Vercel

- El portfolio vende el perfil profesional, no servicios: encaja en el uso personal del plan Hobby.
- Nuxt se detecta solo (preset `vercel` de Nitro): sin archivos de config de plataforma en el repo.
- Las funciones no tienen el techo de 10 ms de CPU de Workers gratis; el SSR de un 404 o el bot entran holgados.
- Previews automáticas por PR y producción en `main`, con el check de CI de GitHub como compuerta de **merge** (no de deploy: Vercel despliega cada push igual; activá la protección de rama del paso 1.3).
- Analytics, Speed Insights, optimización de imágenes y WAF con rate limiting en el mismo panel.

## Límites del plan Hobby (por mes)

| Recurso | Límite |
|---|---|
| Transferencia (Fast Data Transfer) | 100 GB |
| Invocaciones de funciones | 1.000.000 |
| CPU activa de funciones | 4 CPU-h |
| Transformaciones de imagen (`/_vercel/image`) | 5.000 |
| Web Analytics | 50.000 eventos |
| Speed Insights | 10.000 eventos |
| WAF Rate Limiting | 1 regla por proyecto |

**Si se excede un límite, Vercel pausa el proyecto** hasta el próximo ciclo (no cobra). Por eso:
las páginas se prerenderizan (no invocan funciones), el bot tiene rate limit y las imágenes usan pocos anchos.

## Cómo queda armado

1. **Prerender.** `/` y `/proyectos/<slug>` (la lista sale de `projects` en `data/portfolio.ts`) se generan en el
   build y Vercel los sirve desde el CDN (`.vercel/output/static`). `/api/**` es dinámico (`prerender: false`) y
   corre en una única función (`__fallback.func`), igual que cualquier URL desconocida (404 renderizado con nonce).
   No es `nuxt generate`: el servidor sigue existiendo.
2. **Headers de seguridad en páginas prerenderizadas.** `nuxt-security` con
   `ssg: { hashScripts: true, meta: true, nitroHeaders: true, exportToPresets: true }`:
   - En el prerender calcula el SHA-256 de cada script inline y usa el SRI de los externos → CSP por página.
   - `exportToPresets` copia los headers de cada página a `routeRules`; el preset `vercel` de Nitro los escribe como
     rutas `{ src, headers, continue: true }` en `.vercel/output/config.json`. Ese archivo es el que manda en Vercel
     (el `<meta http-equiv>` del HTML queda de respaldo y no admite `frame-ancestors`).
   - Resultado verificado: `^/$` y `^/proyectos/<slug>/?$` llevan CSP (con hashes y `frame-ancestors 'none'`),
     HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, Permissions-Policy, COOP, CORP y
     `Origin-Agent-Cluster`. La regla global `^(?:/(.*))?$` pone HSTS, XFO, nosniff y Referrer-Policy en todo lo demás.
   - Ojo (bug de Nitro 2.x): el prerenderer leía assets de `.output/public`; si había un build node viejo, servía ese
     HTML y el config.json salía **sin CSP por página**. `nuxt.config.ts` lo corrige en el hook `prerender:config`.
     Si cambiás algo de esto, verificá el config.json (ver "Probar en local").
3. **Analytics y Speed Insights** (`@vercel/analytics`, `@vercel/speed-insights` como módulos de Nuxt). Son plugins
   de cliente que crean un `<script src>` con `document.createElement` (no inyectan inline): lo permite
   `'strict-dynamic'` porque lo crea el bundle de Nuxt, que ya está autorizado por nonce/hash/SRI. Cargan
   `/_vercel/insights/script.js` y `/_vercel/speed-insights/script.js` y envían a `/_vercel/...` (mismo origen:
   `connect-src 'self'` cubre los envíos; en `script-src` lo que autoriza la carga es `'strict-dynamic'`, ya que los
   navegadores CSP3 ignoran `'self'` cuando está presente). En `npm run dev` cargan la versión debug desde
   `va.vercel-scripts.com` y no envían datos. Fuera de Vercel (build node) el script da 404 y solo loguea un aviso.
4. **Imágenes.** `@nuxt/image` con provider `vercel` en Vercel y `ipx` en local (`/_ipx`). Vercel solo acepta los
   anchos de `images.sizes` (config.json), que salen de `image.screens` en `nuxt.config.ts`. Cada combinación
   imagen + ancho + calidad cuenta como una transformación (5.000/mes): no sumar anchos sin necesidad.
   **Estado actual:** el módulo queda listo, pero hoy todas las imágenes son SVG y van como `<img>` (Vercel no
   optimiza SVG). Usar `<NuxtImg>` solo cuando lleguen fotos raster (retrato, capturas): recién ahí se consume cuota.
5. **Rate limit de `/api/bot`.** Dos capas:
   - `nuxt-security`: 20 req/min por IP, en memoria. En serverless es **best-effort**: cada instancia de la función
     cuenta por separado y se pierde al reciclarse.
   - **WAF de Vercel** (el límite real, ver abajo). **No publicar el dominio sin crear la regla.**
   - Sin CORS en ninguna ruta: otros sitios no pueden llamar al bot desde el navegador.
6. **Caché del feed de GitHub**: en memoria, por instancia. Si hiciera falta compartirla, usar un KV externo.

## Pasos

### 1. GitHub
- [ ] Repo privado `braian-portfolio`; `git remote add origin <url>` y `git push -u origin main`.
- [x] `.github/workflows/ci.yml`: `npm ci` → `npm run typecheck` → `npm run build:vercel` (Node 22) en cada push a
  `main` y en cada PR. Permisos `contents: read`, no despliega.
- [ ] Proteger `main`: cambios por PR con el check `CI / build` requerido.

### 2. Importar el repo en Vercel
- [ ] vercel.com → **Add New… → Project → Import Git Repository** → conectar GitHub. Al instalar la app de Vercel
  en GitHub elegir **Only select repositories** → `braian-portfolio` (acceso mínimo al repo privado).
- [ ] Framework Preset: **Nuxt.js** (detectado). Build command, output e install: dejar los valores por defecto
  (`nuxt build`; Vercel pone el preset solo). Root directory: `/`.
- [ ] Settings → General → Node.js Version: **22.x** (igual que el CI).
- [ ] Settings → Git: Production Branch `main`. Cada PR genera una preview.
- [ ] Settings → Deployment Protection: dejar **Vercel Authentication** activado para previews.
- [ ] Analytics y Speed Insights: pestaña de cada uno en el proyecto → **Enable** (sin esto `/_vercel/insights` da 404).

### 3. Variables de entorno (Settings → Environment Variables)
- `NUXT_PUBLIC_GITHUB_USER` = `BraianProgramaSistemas` (público; Production + Preview).
- `NUXT_GITHUB_TOKEN` (opcional): token fine-grained de **solo lectura**, sin acceso a repos privados. Marcarlo
  **Sensitive**. Solo existe en Vercel: nunca en el repo ni en `.env` commiteado.
- Local: copiar `.env.example` a `.env` para `npm run dev`.

### 4. Regla WAF de rate limiting (Hobby: 1 regla por proyecto)
Proyecto → **Firewall → Configure → New Rule**:
- Nombre: `bot-rate-limit`.
- If: **Request Path** `equals` `/api/bot` (opcional: AND **Method** `equals` `POST`).
- Then: **Rate Limit** → algoritmo **Fixed Window**, ventana **60 s**, **10 requests**, clave **IP**.
- Acción al exceder: **Too Many Requests (429)**.
- Guardar y **Publish**. Probar desde una IP: el request 11 dentro del minuto debe dar 429.

### 5. Dominio `.dev` (lo compra el usuario afuera, por ejemplo en Cloudflare Registrar)
- Precio del `.dev` comprado en Vercel: TODO (no confirmado). Comprado en Cloudflare Registrar va al costo.
- [ ] Vercel → Project → Settings → **Domains → Add** → `tudominio.dev` y `www.tudominio.dev`
  (elegir cuál redirige al otro; recomendado: apex principal, `www` → 308 al apex).
- [ ] Vercel muestra los registros a crear. En Cloudflare (Registrar obliga a usar su DNS) → DNS → Records:
  - apex: registro **A** al valor que indica Vercel (hoy suele ser `76.76.21.21`).
  - `www`: **CNAME** al valor que indica Vercel (p. ej. `cname.vercel-dns.com` o uno propio del proyecto).
  - Proxy status: **DNS only** (nube gris). Con el proxy naranja Vercel no puede emitir el certificado y se
    duplican caché/WAF.
- [ ] Esperar "Valid Configuration" en Vercel; el certificado lo emite Vercel.
- `.dev` está en la lista de precarga HSTS de los navegadores: siempre HTTPS, nunca hay HTTP plano.

### 6. Checklist post-deploy
- [ ] `curl -sI https://tudominio.dev/` y `curl -sI https://tudominio.dev/proyectos/<slug>`: CSP con hashes y
  `frame-ancestors 'none'`, **un solo** `strict-transport-security`, `x-frame-options: DENY`, `nosniff`,
  `referrer-policy`, `permissions-policy`.
- [ ] Consola del navegador en `/` y en un proyecto: sin violaciones de CSP; carga de
  `/_vercel/insights/script.js` y `/_vercel/speed-insights/script.js` en 200.
- [ ] `POST /api/bot` con `{"message":"hi"}` → 200; con `{"message":""}` → 400; ráfaga de 11+ en un minuto → 429.
- [ ] `GET /api/github` responde (con o sin token).
- [ ] Una URL inexistente → 404 renderizado, con CSP.
- [ ] securityheaders.com y Mozilla Observatory: objetivo A+.
- [ ] Panel → Usage: revisar transferencia, invocaciones, transformaciones de imagen y eventos la primera semana.
- [ ] (Opcional) Enviar el dominio a hstspreload.org.

## Probar en local

```bash
npm run build:vercel              # genera .vercel/output (no despliega)
node -e "const c=require('./.vercel/output/config.json');for(const r of c.routes)if(r.headers&&r.headers['content-security-policy'])console.log(r.src)"
npm run build && PORT=3005 node .output/server/index.mjs   # build node, headers reales con curl
```

`npx vercel deploy --prebuilt` existe, pero el deploy lo hace la integración de Git: no hace falta la CLI.

## Fuentes
- Nuxt en Vercel: https://vercel.com/docs/frameworks/full-stack/nuxt
- Plan Hobby y límites: https://vercel.com/docs/plans/hobby · https://vercel.com/docs/limits
- Build Output API (`config.json`, `images`): https://vercel.com/docs/build-output-api/v3/configuration
- Web Analytics: https://vercel.com/docs/analytics/quickstart · Speed Insights: https://vercel.com/docs/speed-insights/quickstart
- WAF Rate Limiting: https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting
- Dominios: https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Preset de Nitro: https://nitro.build/deploy/providers/vercel
- `@nuxt/image` + Vercel: https://image.nuxt.com/providers/vercel
- HSTS en `.dev`: https://security.googleblog.com/2017/09/broadening-hsts-to-secure-more-of-web.html
