<template>
  <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="text-editorial" aria-hidden="true">
    <path d="M3 15c4 3 6 6 8 10 5-10 12-17 26-22" />
    <path v-if="double" d="M11 17c3 2 4 4 5 6 4-7 9-12 18-16" opacity=".75" />
  </svg>
</template>

<script setup lang="ts">
defineProps<{ double?: boolean }>()
</script>
