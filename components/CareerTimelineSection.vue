<template>
  <section id="career" aria-labelledby="career-title" class="scroll-mt-4">
    <h2 id="career-title" class="headline text-[clamp(2.4rem,5vw,4.4rem)]">Career &amp; academic timeline</h2>

    <ol class="mt-8 space-y-12">
      <li v-for="(entry, i) in timeline" :key="entry.title" class="relative grid gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <h3 class="headline flex items-baseline gap-3 text-3xl sm:text-4xl">
            <span class="h-3.5 w-3.5 shrink-0 translate-y-[-0.2em] rounded-full bg-ink" aria-hidden="true" />
            {{ entry.kind === 'work' ? '1.5 years in IT systems' : 'Academic background' }}
          </h3>
          <p class="mt-1 pl-6 font-headline text-2xl uppercase text-ink-soft">{{ entry.org }}</p>
          <p class="pl-6 font-semibold">{{ entry.title }}</p>
          <ul class="mt-3 space-y-1 pl-6 text-[17px] leading-snug">
            <li v-for="b in entry.bullets" :key="b" class="pl-4 -indent-4">• {{ b }}</li>
          </ul>

          <!-- Línea de tiempo horizontal -->
          <div class="mt-5 flex items-center gap-3 pl-6" aria-hidden="true">
            <span class="h-4 w-4 shrink-0 rounded-full border-2 border-ink" :class="entry.kind === 'work' ? 'bg-ink' : 'bg-cobalt'" />
            <span class="h-[3px] flex-1 bg-ink" />
            <span v-if="entry.kind === 'education'" class="h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-editorial" />
            <span v-if="entry.kind === 'education'" class="h-0 flex-1 border-t-[3px] border-dotted border-ink" />
            <svg viewBox="0 0 14 20" class="-ml-3 h-5 w-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M2 2l9 8-9 8" /></svg>
          </div>
          <p class="mt-1 pl-6 font-mono text-xs text-ink-faded">{{ entry.period }}</p>
        </div>

        <!-- Recorte lateral -->
        <figure v-if="i === 0" class="relative hidden w-56 rotate-[1.5deg] md:block">
          <span class="tape -left-4 -top-3 -rotate-12" aria-hidden="true" />
          <span class="tape -bottom-3 -right-4 -rotate-12" aria-hidden="true" />
          <div class="halftone halftone--red aspect-[4/3] border-2 border-ink">
            <img src="/lanus-map.svg" alt="Street map of Lanús" width="320" height="240">
          </div>
          <figcaption class="script-note mt-2 text-right text-xl">where the code runs</figcaption>
        </figure>
        <div v-else class="hidden items-start gap-3 pt-2 md:flex" aria-hidden="true">
          <span class="rubber-stamp rotate-[-8deg] rounded-full px-4 py-5 text-center text-lg leading-tight">UTN</span>
          <span class="rubber-stamp rubber-stamp--cobalt rotate-[6deg] text-sm">In progress</span>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { timeline } from '~/data/portfolio'
</script>
