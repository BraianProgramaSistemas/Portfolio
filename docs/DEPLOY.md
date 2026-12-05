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
Solución (tarea para el agente `backend`):

1. **Prerenderizar las páginas** (`/` y `/proyectos/*`) en el build con `routeRules: { '/**': { prerender: true } }`.
   Se sirven como archivos estáticos: no consumen CPU del Worker.
2. **El Worker solo atiende `/api/bot` y `/api/github`**, que son livianas.
3. **CSP con hashes en vez de nonce** para las páginas prerenderizadas
   (`nuxt-security` → `ssg: { hashScripts: true, hashStyles: false }`), porque un nonce necesita render por request.
4. **Rate limiting del bot en Cloudflare** (regla del panel) en vez del limitador en memoria de `nuxt-security`,
   que en Workers no se comparte entre instancias.
5. **Caché del feed de GitHub**: en Workers la caché en memoria es por instancia; si hace falta, enlazar un KV.

Si algo de esto no alcanza, el plan Workers Paid (USD 5/mes) sube el límite de CPU.

## Pasos

### 1. GitHub
- [ ] Crear el repo `braian-portfolio` (definir público o privado).
- [ ] `git remote add origin <url>` y `git push -u origin main`.
- [ ] Proteger `main`: cambios por pull request, con el check de build en verde.
- [ ] GitHub Actions: `npm ci && npm run build` en cada PR (lo arma el agente `backend`).

### 2. Dominio `.dev`
- [ ] Elegir nombre (ideas: `braianbenitez.dev`, `braian-benitez.dev`, `bdbenitez.dev`) y verificar disponibilidad.
- [ ] Comprar en Cloudflare Registrar (usa los nameservers de Cloudflare). Alternativa: Porkbun (~USD 8,75 el primer año, ~12,87 la renovación).
- [ ] `.dev` exige HTTPS en todos los navegadores (está en la lista de precarga HSTS): Cloudflare lo resuelve con su certificado.

### 3. Cloudflare Workers
- [ ] Preset de Nitro: `cloudflare_module` (`NITRO_PRESET=cloudflare_module npm run build`).
- [ ] Agregar `wrangler.toml` / `wrangler.jsonc` con el nombre del Worker y la carpeta de assets.
- [ ] Conectar el repo de GitHub con **Workers Builds**: cada push a `main` despliega; cada PR genera una preview.
- [ ] Variables de entorno: `NUXT_PUBLIC_GITHUB_USER`, opcional `NUXT_GITHUB_TOKEN` (solo lectura).
- [ ] Asociar el dominio `.dev` al Worker (Custom Domain).

### 4. Sello de auditoría propia
- [ ] Regla de rate limiting para `/api/bot`.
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
