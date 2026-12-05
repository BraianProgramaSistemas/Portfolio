import { projects } from './data/portfolio'

const isProd = process.env.NODE_ENV === 'production'

// Build para Cloudflare Workers (`npm run build:cf` → NITRO_PRESET=cloudflare_module).
// En Workers el limitador en memoria no se comparte entre isolates: el límite fuerte
// lo hace una regla de Cloudflare (ver docs/DEPLOY.md).
const isCloudflare = (process.env.NITRO_PRESET ?? '').replace(/-/g, '_').startsWith('cloudflare')

// Páginas que se prerenderizan como HTML estático (no consumen CPU del Worker).
// Se generan desde data/portfolio.ts para no desincronizarse.
const prerenderRoutes = ['/', ...projects.map((p) => `/proyectos/${p.slug}`)]

// Orígenes que pueden mostrarse dentro del iframe de "Edición Especial".
const previewOrigins = projects.map((p) => new URL(p.url).origin)

// Referencia a las opciones de Nitro, para el hook que limpia el `_headers` de Cloudflare.
type HeaderRules = Record<string, { headers?: Record<string, string> }>
let nitroOptions: { routeRules: unknown } | undefined

export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss', 'nuxt-security'],
  tailwindcss: { cssPath: '~/assets/css/main.css' },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Braian D. Benitez — Full-Stack Developer Portfolio',
      meta: [
        { name: 'description', content: 'Full-stack developer (Vue, Nuxt, Laravel, C#, Botmaker). Building resilient digital systems for the public sector.' },
        { name: 'theme-color', content: '#F4EFE6' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Anton&family=Oswald:wght@500;700&family=Permanent+Marker&family=Caveat:wght@600;700&family=Lora:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    // Opcional: token de solo lectura para subir el rate limit de la API de GitHub.
    githubToken: '',
    public: {
      githubUser: 'BraianProgramaSistemas',
    },
  },

  nitro: {
    prerender: {
      routes: prerenderRoutes,
      crawlLinks: false,
      ignore: ['/api'],
    },
    // Workers: Nitro genera .output/server/wrangler.json (main + assets) a partir de
    // wrangler.jsonc y deja .wrangler/deploy/config.json para `wrangler dev/deploy`.
    ...(isCloudflare ? { cloudflare: { deployConfig: true, nodeCompat: true } } : {}),
  },

  hooks: {
    'nitro:init'(nitro) {
      nitroOptions = nitro.options
    },
    // Cloudflare une con coma los headers repetidos de reglas que se solapan en `_headers`
    // ("/*" + "/"), y un HSTS duplicado es inválido. nuxt-security exporta todos los
    // headers por página: acá sacamos de cada página los que ya pone la regla global.
    'nuxt-security:prerenderedHeaders'() {
      if (!isCloudflare || !nitroOptions) return
      // nuxt-security reemplaza el objeto routeRules: hay que leerlo recién acá.
      const nitroRouteRules = nitroOptions.routeRules as HeaderRules
      const global = new Set(Object.keys(nitroRouteRules['/**']?.headers ?? {}).map((h) => h.toLowerCase()))
      for (const [route, rule] of Object.entries(nitroRouteRules)) {
        if (route === '/**' || !rule.headers) continue
        rule.headers = Object.fromEntries(
          Object.entries(rule.headers).filter(([h]) => !global.has(h.toLowerCase())),
        )
      }
    },
  },

  // ── Sello de Auditoría Propia ────────────────────────────────────────────
  security: {
    // Nonce sólo para lo que se renderice por request (p. ej. un 404 en el Worker).
    nonce: true,
    // Páginas prerenderizadas: hashes SHA-256 de scripts inline + integrity (SRI) de los
    // externos, en <meta> y en headers. exportToPresets → `_headers` de Cloudflare.
    ssg: {
      meta: true,
      hashScripts: true,
      hashStyles: false,
      nitroHeaders: true,
      exportToPresets: true,
    },
    sri: true,
    rateLimiter: false, // se activa sólo en /api/bot (ver routeRules)
    headers: {
      crossOriginEmbedderPolicy: false,
      contentSecurityPolicy: {
        'default-src': ["'self'"],
        'script-src': ["'self'", "'nonce-{{nonce}}'", "'strict-dynamic'"],
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com'],
        'img-src': ["'self'", 'data:'],
        'connect-src': ["'self'"],
        'frame-src': previewOrigins,
        'frame-ancestors': ["'none'"],
        'object-src': ["'none'"],
        'base-uri': ["'none'"],
        'form-action': ["'self'"],
        'upgrade-insecure-requests': isProd,
      },
      strictTransportSecurity: isProd
        ? { maxAge: 63072000, includeSubdomains: true, preload: true }
        : false,
      xFrameOptions: 'DENY',
      xContentTypeOptions: 'nosniff',
      referrerPolicy: 'strict-origin-when-cross-origin',
      permissionsPolicy: {
        camera: [],
        microphone: [],
        geolocation: [],
        'display-capture': [],
        fullscreen: [],
      },
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/proyectos/**': { prerender: true },
    // Las APIs corren siempre en el servidor/Worker (github se pide desde el cliente).
    // Sin CORS: solo el propio sitio puede llamar a las APIs desde el navegador
    // (evita que otro sitio use el bot y consuma cuota).
    '/api/**': { prerender: false, security: { corsHandler: false } },
    // En node es el límite real. En Workers es una defensa parcial (por isolate) hasta
    // que exista la regla de rate limiting de Cloudflare sobre el dominio propio.
    '/api/bot': {
      security: { rateLimiter: { tokensPerInterval: 20, interval: 60_000 } },
    },
  },
})
