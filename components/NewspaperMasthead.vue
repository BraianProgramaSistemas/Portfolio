<template>
  <header class="pt-5">
    <div class="h-[3px] bg-ink" />
    <div class="mt-[3px] h-px bg-ink" />

    <div class="grid grid-cols-1 items-center gap-2 pt-5 md:grid-cols-[1fr_auto_1fr]">
      <p class="hidden font-condensed text-[13px] font-medium uppercase leading-tight md:block">
        Latest update:<br><strong>{{ monthYear }} /</strong><br>
        <strong>{{ status }}</strong>
      </p>

      <NuxtLink to="/" class="text-center">
        <h1 class="font-masthead text-[clamp(2.3rem,7.4vw,6rem)] font-black uppercase leading-[0.9] tracking-tight">
          {{ profile.name }}
        </h1>
        <p class="font-masthead text-lg font-bold uppercase tracking-wide sm:text-2xl">{{ profile.role }} Portfolio</p>
      </NuxtLink>

      <p class="hidden text-right font-condensed text-[13px] font-medium uppercase leading-tight md:block">
        Latest update:<br><strong>{{ monthYear }} /</strong><br>
        <strong>{{ status }}</strong>
      </p>
    </div>

    <div class="mt-2 border-y border-ink py-0.5 text-center font-masthead text-sm font-bold uppercase tracking-wide">
      Est. 2025 // Buenos Aires, AR
    </div>
    <nav aria-label="Sections" class="rule-double-b">
      <ul class="flex flex-wrap justify-center gap-x-8 gap-y-1 py-2 font-condensed text-[15px] font-medium uppercase tracking-wider">
        <li v-for="link in links" :key="link.href">
          <NuxtLink :to="link.href" class="decoration-editorial decoration-2 underline-offset-4 hover:underline">{{ link.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short', year: 'numeric', timeZone: 'America/Argentina/Buenos_Aires',
}).format(new Date())
const status = profile.available ? 'Available for work' : 'Open to talk'

const links = [
  { label: 'Front page', href: '/#front' },
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#classifieds' },
  { label: 'Career', href: '/#career' },
  { label: 'Contact', href: '/#letters' },
]
</script>
