# Plan de despliegue

Fecha: 2026-12-05. Precios y límites cambian: verificalos al momento de comprar.

## Recomendación

**GitHub (código) → Cloudflare Workers (hosting) → dominio `.dev` en Cloudflare Registrar.**

| Criterio | Cloudflare Workers | Vercel Hobby |
|---|---|---|
| Plan gratis | 100.000 requests/día | 1M invocaciones/mes, 100 GB de transferencia |
| CPU por request (gratis) | **10 ms** ⚠️ | holgado (hasta 300 s de duración) |
| Uso comercial | permitido | Hobby es para uso personal / no comercial (verificar el texto oficial) |
| Dominio `.dev` | Registrar al costo (~USD 12/año, sin recargo) | se compra aparte o en Vercel (precio no verificado) |
| Seguridad | WAF, rate limiting y DNS en el mismo panel | headers propios; WAF en planes pagos |
| Encaje con el portfolio | Ya usás Cloudflare en el Municipio: suma a la historia de "auditoría propia" | Cero configuración para Nuxt |

**Por qué Cloudflare:** dominio al costo, DNS + WAF + rate limiting en el mismo lugar, uso comercial permitido
(el portfolio busca trabajo) y es la misma plataforma que mostrás en tus proyectos.
Cloudflare hoy recomienda **Workers** (no Pages) para proyectos full-stack nuevos.

**Cuándo elegir Vercel:** si querés el camino más corto sin tocar configuración y no te preocupa el uso comercial del plan Hobby.

## El riesgo de los 10 ms y cómo lo evitamos

Renderizar páginas Vue en el servidor en cada visita puede pasar los 10 ms de CPU del plan gratis.
Estado: **implementado** (agente `backend`, 2026-12-05).

1. **Páginas prerenderizadas.** `nuxt.config.ts` prerenderiza `/` y `/proyectos/<slug>`; la lista sale de
   `projects` en `data/portfolio.ts` (agregar un proyecto lo agrega al build). `/api/**` tiene `prerender: false`.
   Quedan como HTML en `.output/public` y Cloudflare los sirve como assets: no consumen CPU del Worker.
   No es `nuxt generate`: el servidor sigue existiendo para las APIs y para URLs desconocidas (404 renderizado).
2. **El Worker solo atiende `/api/bot`, `/api/github`** y las rutas que no son archivo (404).
3. **CSP con hashes.** `nuxt-security` → `ssg: { hashScripts: true, hashStyles: false, meta: true, exportToPresets: true }`.
   En el prerender calcula el SHA-256 de cada script inline y usa el `integrity` (SRI) de los externos.
   La CSP va en dos lugares: `<meta http-equiv>` dentro del HTML y en `.output/public/_headers`, que Nitro genera
   para Cloudflare. El `_headers` es el que vale: el `<meta>` no admite `frame-ancestors`.
   El nonce sigue activo para lo que se renderiza por request (404 en el Worker, build node).
   Un hook en `nuxt.config.ts` saca de cada página los headers que ya pone la regla `/*`: Cloudflare une con coma
   los headers repetidos y un HSTS duplicado es inválido.
4. **Rate limiting del bot.** El limitador en memoria de `nuxt-security` (20 requests/min por IP) queda activo
   en los dos builds. En Workers es solo una defensa parcial, porque cada isolate cuenta por separado; el límite
   fuerte es esta regla de Cloudflare. **No publicar en producción hasta crearla.** La regla requiere el dominio
   propio en Cloudflare y no aplica a `*.workers.dev`.
   Además, `/api/**` no envía headers CORS, así que otros sitios no pueden llamar al bot desde el navegador.
   - Panel → dominio → **Security → WAF → Rate limiting rules → Create rule**.
   - Nombre: `bot-rate-limit`.
   - Expresión: `(http.request.uri.path eq "/api/bot" and http.request.method eq "POST")`
   - Contar por: IP. Umbral: **5 requests cada 10 segundos** (el plan gratis solo permite períodos de 10 s;
     equivale a ~20-30/min, parecido al límite local).
   - Acción: **Block**, duración 10 segundos.
5. **Caché del feed de GitHub**: en Workers la caché en memoria es por instancia; si hace falta, enlazar un KV.

Si algo de esto no alcanza, el plan Workers Paid (USD 5/mes) sube el límite de CPU.

## Pasos

### 1. GitHub
- [ ] Crear el repo `braian-portfolio` (definir público o privado).
- [ ] `git remote add origin <url>` y `git push -u origin main`.
- [ ] Proteger `main`: cambios por pull request, con el check de build en verde.
- [x] GitHub Actions: `.github/workflows/ci.yml` corre `npm ci && npm run build:cf` (Node 22) en cada push a `main` y en cada PR. No despliega.
- [ ] Al proteger `main`, marcar como requerido el check `CI / build`.

### 2. Dominio `.dev`
- [ ] Elegir nombre (ideas: `braianbenitez.dev`, `braian-benitez.dev`, `bdbenitez.dev`) y verificar disponibilidad.
- [ ] Comprar en Cloudflare Registrar (usa los nameservers de Cloudflare). Alternativa: Porkbun (~USD 8,75 el primer año, ~12,87 la renovación).
- [ ] `.dev` exige HTTPS en todos los navegadores (está en la lista de precarga HSTS): Cloudflare lo resuelve con su certificado.

### 3. Cloudflare Workers
- [x] Preset de Nitro: `cloudflare_module` → `npm run build:cf` (usa `cross-env`, anda en Windows).
- [x] `wrangler.jsonc` en la raíz: nombre `braian-portfolio`, `compatibility_date`, `nodejs_compat`, `vars`.
  En el build Nitro le suma `main` y `assets` (binding `ASSETS`, carpeta `.output/public`) y escribe
  `.output/server/wrangler.json`; `.wrangler/deploy/config.json` hace que `wrangler dev/deploy` en la raíz usen ese archivo.
- [x] Scripts: `npm run preview:cf` (wrangler dev local, sin login, http://localhost:8787) y `npm run deploy:cf`
  (wrangler deploy; pide `wrangler login`). Siempre después de `npm run build:cf`.
- [ ] Conectar el repo con **Workers Builds**: panel de Cloudflare → **Workers & Pages → Create → Import a repository**
  → elegir GitHub y el repo `braian-portfolio` (autoriza la app de Cloudflare en GitHub).
  - Nombre del Worker: `braian-portfolio` (tiene que coincidir con `name` de `wrangler.jsonc`).
  - Build command: `npm run build:cf` · Deploy command: `npx wrangler deploy` · Directorio raíz: `/`.
  - Rama de producción: `main`. Activar **builds para ramas que no son de producción**: cada PR genera una
    preview con `npx wrangler versions upload` (es el comando por defecto).
  - Variable de build `NODE_VERSION=22` si el build toma otra versión.
- [ ] Variables de entorno (en runtime, el Worker las lee como `process.env`):
  - `NUXT_PUBLIC_GITHUB_USER`: variable común, ya declarada en `wrangler.jsonc` → `vars` (cambiá el valor ahí).
  - `NUXT_GITHUB_TOKEN` (opcional, token fine-grained de solo lectura): **secreto**, nunca en el repo.
    Panel → Worker → Settings → Variables and Secrets → Add → tipo *Secret*, o `npx wrangler secret put NUXT_GITHUB_TOKEN`.
  - Local: copiar `.env.example` a `.env` para `npm run dev`. En `npm run preview:cf` se usan los `vars` de `wrangler.jsonc`.
- [ ] Asociar el dominio `.dev` al Worker (Custom Domain).

### 4. Sello de auditoría propia
- [ ] Regla de rate limiting para `/api/bot` (los valores exactos están en "El riesgo de los 10 ms", punto 4).
- [ ] Pasar el sitio por securityheaders.com y Mozilla Observatory; objetivo: A+.
- [ ] Enviar el dominio a hstspreload.org (opcional; `.dev` ya está precargado como TLD).

## Fuentes
- Workers, precios y límites: https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare recomienda Workers para full-stack: https://developers.cloudflare.com/pages/
- Registrar y nameservers: https://developers.cloudflare.com/registrar/faq/
- `.dev` en Cloudflare: https://www.cloudflare.com/application-services/products/registrar/buy-dev-domains/
- Porkbun `.dev`: https://porkbun.com/products/domains/dev
- Vercel Hobby: https://vercel.com/docs/plans/hobby
- HSTS en `.dev`: https://security.googleblog.com/2017/09/broadening-hsts-to-secure-more-of-web.html
- Presets de Nitro para Cloudflare: https://nitro.build/deploy/providers/cloudflare
