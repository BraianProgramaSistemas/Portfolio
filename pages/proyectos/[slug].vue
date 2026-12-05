<template>
  <article v-if="project" class="pt-6">
    <!-- Encabezado de la nota -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <NuxtLink to="/#work" class="font-condensed text-[15px] font-medium uppercase tracking-wider decoration-editorial decoration-2 underline-offset-4 hover:underline">
        ← Back to front page
      </NuxtLink>
      <p class="font-masthead text-sm font-bold uppercase tracking-wide">Special edition</p>
    </div>

    <header class="mt-8 max-w-5xl">
      <p class="text-lg italic text-ink-soft">{{ project.kicker }}, {{ project.year }}</p>
      <h2 class="headline print-in mt-1 text-[clamp(2.1rem,6vw,5.2rem)] [overflow-wrap:anywhere]">{{ project.title }}</h2>
      <p class="mt-4 max-w-3xl text-xl leading-snug sm:text-2xl">{{ project.summary }}</p>
    </header>

    <dl class="mt-8 grid gap-y-3 border-y border-ink py-3 text-[15px] sm:grid-cols-3">
      <div><dt class="inline font-semibold">Role:</dt> <dd class="inline">{{ project.role }}</dd></div>
      <div><dt class="inline font-semibold">Year:</dt> <dd class="inline">{{ project.year }}</dd></div>
      <div><dt class="inline font-semibold">Built with:</dt> <dd class="inline">{{ project.stack.join(', ') }}</dd></div>
    </dl>

    <div class="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-12">
      <!-- Imagen principal -->
      <figure class="lg:sticky lg:top-6 lg:col-span-7 lg:self-start">
        <div class="relative">
          <span class="tape -left-5 -top-2 -rotate-[24deg]" aria-hidden="true" />
          <span class="tape -right-5 -top-2 rotate-[24deg]" aria-hidden="true" />
          <ClipWindow :title="host">
            <div class="relative aspect-[16/11] bg-white">
              <iframe
                v-if="live"
                :src="project.url"
                :title="`Live preview of ${project.title}`"
                class="h-full w-full"
                loading="lazy"
                referrerpolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups"
              />
              <div v-else class="halftone halftone--red halftone--reveal h-full w-full">
                <img :src="project.image" :alt="`Screenshot of ${project.title}`" width="800" height="500">
              </div>
            </div>
          </ClipWindow>
        </div>
        <figcaption class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button class="btn-press" @click="live = !live">{{ live ? 'Show the screenshot' : 'Load the live site' }}</button>
          <a :href="project.url" target="_blank" rel="noopener noreferrer" class="btn-ghost">Visit the site ↗</a>
          <span class="w-full text-sm italic text-ink-faded">
            If the live site stays blank, it blocks embedding. Use "Visit the site" instead.
          </span>
        </figcaption>
      </figure>

      <!-- Cuerpo de la nota -->
      <div class="lg:col-span-5">
        <section v-for="block in reportBlocks" :key="block.title" class="mb-10">
          <h3 class="headline border-b-2 border-ink pb-2 text-3xl">{{ block.title }}</h3>
          <ul class="mt-4 space-y-3 text-[17px] leading-[1.6]">
            <li v-for="line in block.lines" :key="line" class="border-l-[3px] border-ink/70 pl-3">{{ line }}</li>
          </ul>
        </section>

        <!-- Recuadro de auditoría: el único adorno de la página -->
        <aside class="relative border-2 border-ink p-5" aria-labelledby="audit-title">
          <h3 id="audit-title" class="headline text-2xl">Security audit &amp; Cloudflare checklist</h3>
          <ul class="mt-4 space-y-2.5">
            <li v-for="a in project.report.audit" :key="a.item" class="flex items-center gap-3">
              <HandCheck v-if="a.done" class="h-5 w-7 shrink-0" />
              <span v-else class="h-5 w-7 shrink-0 border-2 border-dashed border-ink/50" aria-hidden="true" />
              <span class="text-[16px]">{{ a.item }}<span class="sr-only">{{ a.done ? ' (done)' : ' (pending)' }}</span></span>
            </li>
          </ul>
          <span
            v-if="allDone"
            class="rubber-stamp stamp-in absolute -bottom-5 -right-3 bg-paper px-3 text-2xl"
            style="--rot: 8deg; --delay: .8s"
          >Verified</span>
        </aside>
      </div>
    </div>

    <!-- Más de esta edición -->
    <nav aria-label="More projects" class="mt-20">
      <div class="rule-double" />
      <h3 class="headline mt-6 text-3xl">More from this edition</h3>
      <ul class="mt-6 grid gap-8 sm:grid-cols-2">
        <li v-for="p in others" :key="p.slug">
          <NuxtLink :to="`/proyectos/${p.slug}`" class="group grid grid-cols-[7rem_1fr] items-center gap-5">
            <div class="halftone halftone--reveal aspect-[16/10] border-2 border-ink">
              <img :src="p.image" alt="" width="800" height="500" loading="lazy">
            </div>
            <div>
              <p class="text-sm italic text-ink-soft">{{ p.kicker }}, {{ p.year }}</p>
              <p class="headline text-2xl group-hover:text-editorial">{{ p.title }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </article>
</template>

<script setup lang="ts">
import { projects } from '~/data/portfolio'

const route = useRoute()
const project = projects.find((p) => p.slug === route.params.slug)
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Story not found', fatal: true })
}

const live = ref(false)
const host = new URL(project.url).hostname.replace(/^www\./, '')
const allDone = project.report.audit.every((a) => a.done)
const others = projects.filter((p) => p.slug !== project.slug)

// Los bloques sin contenido real (p. ej. Botmaker en un sitio estático) no se muestran.
const reportBlocks = [
  { title: 'Frontend & UX', lines: project.report.frontend },
  { title: 'Infrastructure', lines: project.report.infra },
  { title: 'Botmaker AI integration', lines: project.caps.botmaker ? project.report.botmaker : [] },
].filter((b) => b.lines.length)

useSeoMeta({
  title: `${project.title} — Special edition`,
  description: project.summary,
  ogDescription: project.summary,
})
</script>
