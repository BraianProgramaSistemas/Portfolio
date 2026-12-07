import { projects } from './data/portfolio'

const isProd = process.env.NODE_ENV === 'production'

// Build para Vercel: en Vercel lo detecta solo (env VERCEL=1); en local `npm run build:vercel`
// (NITRO_PRESET=vercel). Se usa para elegir el provider de imágenes.
const isVercel = !!process.env.VERCEL || (process.env.NITRO_PRESET ?? '').startsWith('vercel')

// Páginas que se prerenderizan como HTML estático (las sirve el CDN, no invocan funciones).
// Se generan desde data/portfolio.ts para no desincronizarse.
const prerenderRoutes = ['/', ...projects.map((p) => `/proyectos/${p.slug}`)]

// Orígenes que pueden mostrarse dentro del iframe de "Edición Especial".
const previewOrigins = projects.map((p) => new URL(p.url).origin)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },

  modules: [
    '@nuxtjs/tailwindcss',
    'nuxt-security',
    '@nuxt/image',
    // Vercel Web Analytics y Speed Insights: plugins solo de cliente que inyectan
    // /_vercel/insights/script.js y /_vercel/speed-insights/script.js (mismo origen).
    // En dev cargan la versión debug desde va.vercel-scripts.com y no envían datos.
    '@vercel/analytics',
    '@vercel/speed-insights',
  ],
  tailwindcss: { cssPath: '~/assets/css/main.css' },

  // <NuxtImg>: en Vercel usa su optimizador (/_vercel/image, cuenta para el cupo de
  // transformaciones); en local, ipx (/_ipx). Vercel solo acepta los anchos declarados en
  // `images.sizes` del config.json, que @nuxt/image arma con los valores de `screens`:
  // breakpoints de Tailwind + los anchos que usan las imágenes del sitio (x1 y x2).
  image: {
    provider: isVercel ? 'vercel' : 'ipx',
    quality: 80,
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      '2xl': 1536,
      w400: 400,
      w800: 800,
      w1600: 1600,
    },
  },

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
  },

  hooks: {
    // Bug de Nitro 2.x: el prerenderer (preset `nitro-prerender`) resuelve su `publicDir` a
    // `.output/public` aunque el build sea para otro preset. Con preset vercel, si quedó un
    // build node previo, sirve ESE html viejo como asset estático: no pasa por el renderer,
    // nuxt-security no captura sus headers y config.json sale sin CSP por página.
    // Lo apuntamos al publicDir real del build (.vercel/output/static en Vercel).
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:config', (config) => {
        config.output = { ...config.output, publicDir: nitro.options.output.publicDir }
      })
    },
  },

  // ── Sello de Auditoría Propia ────────────────────────────────────────────
  security: {
    // Nonce sólo para lo que se renderice por request (p. ej. un 404 en la función).
    nonce: true,
    // Páginas prerenderizadas: hashes SHA-256 de scripts inline + integrity (SRI) de los
    // externos, en <meta> y en headers. exportToPresets → headers por ruta en routeRules,
    // que el preset vercel vuelca a .vercel/output/config.json (ver docs/DEPLOY.md).
    ssg: {
      meta: true,
      hashScripts: true,
      hashStyles: false,
      nitroHeaders: true,
      exportToPresets: true,
    },
    sri: true,
    rateLimiter: false, // se activa sólo en /api/bot (ver routeRules)
    // Sin CORS en ninguna ruta: el sitio no se consume desde otros orígenes.
    corsHandler: false,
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
    // Las APIs corren siempre en la función (github se pide desde el cliente).
    // Sin CORS: solo el propio sitio puede llamar a las APIs desde el navegador
    // (evita que otro sitio use el bot y consuma cuota).
    '/api/**': { prerender: false, security: { corsHandler: false } },
    // En node es el límite real. En Vercel es best-effort (memoria por instancia de la
    // función); el límite fuerte es la regla WAF Rate Limiting (ver docs/DEPLOY.md).
    '/api/bot': {
      security: { rateLimiter: { tokensPerInterval: 20, interval: 60_000 } },
    },
  },
})
