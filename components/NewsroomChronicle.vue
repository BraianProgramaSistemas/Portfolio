<template>
  <article aria-labelledby="chronicle-title">
    <h2 id="chronicle-title" class="headline text-[clamp(2.2rem,4vw,3.4rem)]">Newsroom chronicle</h2>

    <div class="mt-6 flex items-end gap-4 border-b-2 border-ink pb-4">
      <p class="font-headline text-[5rem] leading-[0.8] text-editorial">1.5</p>
      <p class="headline pb-1 text-2xl">years in<br>IT systems</p>
    </div>

    <p class="mt-5 text-[17px] leading-[1.7]">
      The municipal IT department is where the craft got real: requests arriving from every area of the city,
      software that residents use to get things done, and no room for "it worked on my machine".
    </p>

    <h3 class="headline mt-8 text-2xl">How a 3-person agile team ships</h3>
    <ul class="mt-3 space-y-3 text-[16px] leading-snug">
      <li v-for="item in items" :key="item.lead" class="border-l-[3px] border-ink pl-3">
        <strong class="font-semibold">{{ item.lead }}</strong> {{ item.rest }}
      </li>
    </ul>
  </article>
</template>

<script setup lang="ts">
const items = [
  { lead: 'GitHub', rest: 'for every change: branches, pull requests and peer review.' },
  { lead: 'Internal tickets', rest: 'from municipal areas, triaged and shipped in short cycles.' },
  { lead: 'Cloudflare & Vercel', rest: 'for delivery, caching and the security perimeter.' },
  { lead: 'Botmaker', rest: 'bots that answer residents and hand off to people when needed.' },
]
</script>
