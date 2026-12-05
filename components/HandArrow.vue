<template>
  <svg
    :viewBox="variant === 'curve' ? '0 0 120 60' : '0 0 80 24'"
    fill="none"
    stroke="currentColor"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="text-editorial"
    :class="{ 'draw-in': animated }"
  >
    <template v-if="variant === 'curve'">
      <path pathLength="1" d="M6 10c22 34 62 42 98 30" />
      <path pathLength="1" d="M92 30l13 9-14 8" />
    </template>
    <template v-else>
      <path pathLength="1" d="M3 13c18-2 44-3 70-1" />
      <path pathLength="1" d="M62 4l12 8-12 9" />
    </template>
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'straight' | 'curve'; animated?: boolean }>(), {
  variant: 'straight',
  animated: false,
})
</script>
