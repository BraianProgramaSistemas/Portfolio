<template>
  <div class="clip-window">
    <span v-if="tape" class="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden="true" />
    <div class="clip-window__bar">
      <span class="flex items-center gap-1.5" aria-hidden="true">
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.2h-4l-.4 2.7a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1l.4 2.7h4l.4-2.7c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>
        <span class="h-4 w-px bg-ink" />
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" /></svg>
      </span>
      <span v-if="title" class="truncate font-headline text-sm uppercase tracking-wide">{{ title }}</span>
      <span class="flex items-center gap-1" aria-hidden="true">
        <span v-if="dots" class="flex gap-1">
          <span class="h-2.5 w-2.5 rounded-full bg-editorial" /><span class="h-2.5 w-2.5 rounded-full bg-ink/30" /><span class="h-2.5 w-2.5 rounded-full bg-cobalt" />
        </span>
        <svg v-else viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </span>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title?: string; tape?: boolean; dots?: boolean }>()
</script>
