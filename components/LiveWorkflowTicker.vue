<template>
  <section aria-labelledby="wire-title" class="border-2 border-ink bg-paper">
    <header class="flex items-center justify-between gap-2 border-b-2 border-ink px-3 py-2">
      <h2 id="wire-title" class="font-headline text-2xl uppercase leading-none sm:text-3xl">Active workflows</h2>
      <span class="flex items-center gap-1.5 text-xs" :title="isLive ? 'Live from GitHub' : 'Archived sample'">
        <svg viewBox="0 0 16 16" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.5 15.6c.4 0 .5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.5 7.5 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.8-3.6 4 .3.3.6.8.6 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 8 0z"/></svg>
        <span class="h-2 w-2 rounded-full" :class="isLive ? 'bg-editorial' : 'bg-ink/30'" />
        <span class="sr-only">{{ isLive ? 'Live from GitHub' : 'Archived sample' }}</span>
      </span>
    </header>

    <ol aria-live="polite">
      <li v-if="pending" class="px-3 py-3 text-sm italic text-ink-faded">Fetching the latest commits…</li>
      <li
        v-for="item in data?.items ?? []"
        v-else
        :key="item.id"
        class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-ink/40 px-3 py-2 last:border-0"
      >
        <svg viewBox="0 0 16 16" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path :d="GH" /></svg>
        <p class="min-w-0 truncate font-condensed text-[17px]" :title="item.message">
          {{ item.repo.split('/').pop() }}<span class="font-light text-ink-soft"> · {{ item.message }}</span>
        </p>
        <p class="whitespace-nowrap font-condensed text-[15px] text-ink-soft">
          → {{ item.date ? timeAgo(item.date) : item.type.toLowerCase() }}
        </p>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
const { data, pending } = await useFetch('/api/github', { lazy: true, server: false })
const isLive = computed(() => data.value?.source === 'github')
const GH = 'M8 0a8 8 0 0 0-2.5 15.6c.4 0 .5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.5 7.5 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.8-3.6 4 .3.3.6.8.6 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 8 0z'

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000)
  if (mins < 60) return `${mins} min ago`
  const hours = Math.round(mins / 60)
  if (hours < 48) return `${hours} h ago`
  return `${Math.round(hours / 24)} days ago`
}
</script>
