<template>
  <section id="classifieds" aria-labelledby="classifieds-title" class="scroll-mt-4">
    <h2 id="classifieds-title" class="headline text-[clamp(2.2rem,4vw,3.4rem)]">Classifieds &amp; technical audits</h2>
    <p class="mt-2 text-lg italic text-ink-soft">What I offer, and how I handle each part of the job.</p>

    <div class="mt-8 grid gap-5 sm:grid-cols-2">
      <article
        v-for="(ad, i) in classifieds"
        :key="ad.id"
        class="border-2 border-ink p-5"
        :class="{ 'sm:col-span-2': i === classifieds.length - 1 && classifieds.length % 2 === 1 }"
      >
        <div class="flex items-start justify-between gap-3 border-b border-ink pb-2">
          <h3 class="headline text-2xl">{{ ad.title }}</h3>
          <HandCheck class="h-6 w-9 shrink-0" />
        </div>
        <p class="mt-3 font-semibold leading-snug">{{ ad.teaser }}</p>
        <ul class="mt-2 space-y-1 text-[15px] leading-snug text-ink-soft">
          <li v-for="line in ad.detail" :key="line" class="pl-4 -indent-4">— {{ line }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { classifieds } from '~/data/portfolio'
</script>
