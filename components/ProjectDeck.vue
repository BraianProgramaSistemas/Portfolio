<template>
  <section aria-labelledby="work-title">
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <h2 id="work-title" class="headline text-[clamp(2.4rem,5vw,4.4rem)]">Selected work</h2>
      <div role="tablist" aria-label="Projects" class="flex flex-wrap gap-x-6 gap-y-2">
        <button
          v-for="p in projects"
          :id="`tab-${p.slug}`"
          :key="p.slug"
          role="tab"
          :aria-selected="activeSlug === p.slug"
          aria-controls="work-panel"
          class="border-b-[3px] pb-1 font-condensed text-lg font-medium transition-colors"
          :class="activeSlug === p.slug ? 'border-editorial' : 'border-transparent text-ink-faded hover:text-ink'"
          @click="activeSlug = p.slug"
        >
          {{ p.title }}
        </button>
      </div>
    </div>

    <div
      id="work-panel"
      role="tabpanel"
      :aria-labelledby="`tab-${active.slug}`"
      class="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14"
    >
      <!-- Ventanas apiladas (mockup 1) -->
      <div class="relative pr-3 pt-3">
        <span class="tape -top-1 left-10 z-20 -rotate-3" aria-hidden="true" />
        <Transition name="deal" mode="out-in">
          <ClipWindow :key="active.slug" class="relative z-10" :title="host">
            <NuxtLink
              :to="`/proyectos/${active.slug}`"
              class="halftone halftone--red halftone--reveal block aspect-[16/10]"
              :aria-label="`Read the case study of ${active.title}`"
            >
              <img :src="active.image" :alt="`Screenshot of ${active.title}`" width="800" height="500">
            </NuxtLink>
          </ClipWindow>
        </Transition>
        <p class="mt-6 text-sm italic text-ink-faded">Hover the clipping to see it in colour.</p>
      </div>

      <!-- La nota -->
      <Transition name="fade" mode="out-in">
        <article :key="active.slug">
          <p class="text-lg italic text-ink-soft">{{ active.kicker }}, {{ active.year }}</p>
          <h3 class="headline mt-1 text-[clamp(2rem,3.4vw,3rem)]">{{ active.title }}</h3>
          <p class="mt-4 text-[17px] leading-[1.7]">{{ active.summary }}</p>
          <p class="mt-3 text-sm text-ink-faded">Role: {{ active.role }}. Built with {{ active.stack.join(', ') }}.</p>

          <ul class="mt-6 border-t-2 border-ink">
            <li v-for="cap in usedCaps" :key="cap.id" class="grid grid-cols-[auto_1fr_auto] items-start gap-x-3 border-b border-ink/25 py-3">
              <CapIcon :id="cap.id" class="mt-0.5 h-6 w-6" />
              <div>
                <p class="font-condensed text-lg font-medium leading-tight">{{ cap.label }}</p>
                <p class="mt-0.5 text-[15px] leading-snug text-ink-soft">{{ active.caps[cap.id] }}</p>
              </div>
              <HandCheck double class="mt-1 h-6 w-10" />
            </li>
          </ul>

          <div class="mt-7 flex flex-wrap gap-3">
            <NuxtLink :to="`/proyectos/${active.slug}`" class="btn-press">Read the case study</NuxtLink>
            <a :href="active.url" target="_blank" rel="noopener noreferrer" class="btn-ghost">Visit the site ↗</a>
          </div>
        </article>
      </Transition>
    </div>
  </section>
</template>

<script setup lang="ts">
import { capabilities, projects } from '~/data/portfolio'

const activeSlug = ref(projects[0]!.slug)
const active = computed(() => projects.find((p) => p.slug === activeSlug.value) ?? projects[0]!)
const usedCaps = computed(() => capabilities.filter((c) => active.value.caps[c.id]))
const host = computed(() => new URL(active.value.url).hostname.replace(/^www\./, ''))
</script>

<style scoped>
.deal-enter-active, .deal-leave-active, .fade-enter-active, .fade-leave-active { transition: transform .25s ease, opacity .25s ease; }
.deal-enter-from { transform: translate(14px, 18px) rotate(1.2deg); opacity: 0; }
.deal-leave-to { transform: translate(-14px, -10px) rotate(-1.2deg); opacity: 0; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .deal-enter-active, .deal-leave-active, .fade-enter-active, .fade-leave-active { transition: none; }
}
</style>
