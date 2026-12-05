import { projects } from './data/portfolio'

const isProd = process.env.NODE_ENV === 'production'

// Orígenes que pueden mostrarse dentro del iframe de "Edición Especial".
const previewOrigins = projects.map((p) => new URL(p.url).origin)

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
      githubUser: 'TU_USUARIO_GITHUB',
    },
  },

  // ── Sello de Auditoría Propia ────────────────────────────────────────────
  security: {
    nonce: true,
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
    '/api/bot': {
      security: { rateLimiter: { tokensPerInterval: 20, interval: 60_000 } },
    },
  },
})
