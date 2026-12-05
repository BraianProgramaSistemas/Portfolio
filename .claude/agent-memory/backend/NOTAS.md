# Notas de entorno (agente backend)

- Windows 10 + Git Bash; Node local 25.x (CI usa 22). `cross-env` para variables en scripts npm.
- Preset que funciona: `NITRO_PRESET=cloudflare_module` (Nitro 2.14 lo muestra como `cloudflare-module`).
  Sin `nitro.cloudflare.deployConfig: true` NO genera `.output/server/wrangler.json` fuera de Workers Builds
  (lo auto-activa solo si detecta el provider `cloudflare_workers`).
- Nitro mezcla `wrangler.jsonc` de la raíz con `main`/`assets` y escribe `.wrangler/deploy/config.json`
  (redirect): `npx wrangler dev` / `deploy` desde la raíz usan el config generado. `wrangler dev` corre sin login.
- `wrangler dev` → http://127.0.0.1:8787. Al cortar, matar `workerd.exe` y los `node.exe` con "wrangler" (PowerShell
  `Get-CimInstance Win32_Process`), si no quedan colgados. Node server: `node .output/server/index.mjs` (puerto 3000).
- nuxt-security 2.7: `ssg.exportToPresets` mete los headers de cada página prerenderizada en `routeRules`
  y Nitro los vuelca a `.output/public/_headers`. Ojo: nuxt-security REEMPLAZA el objeto
  `nitro.options.routeRules` en `prerender:done`; para tocarlo hay que leerlo en el hook
  `nuxt-security:prerenderedHeaders`, no guardar la referencia en `nitro:init`.
- Cloudflare `_headers`: reglas solapadas (`/*` + `/`) unen el mismo header con coma → se dedupe en nuxt.config.
- Assets: `html_handling: "drop-trailing-slash"` para que `/proyectos/x` sirva `x/index.html` sin redirect.
- WARN en build CF sobre `@nuxt/nitro-server/.../cache-driver.js` "could not be resolved": inocuo, no queda import en el bundle.
- Salida de `nuxt build` trae colores ANSI: filtrar con `cat -v | sed 's/\^\[\[[0-9;]*m//g'`.
