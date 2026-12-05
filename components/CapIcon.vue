<template>
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <!-- Docker: ballena con contenedores -->
    <g v-if="id === 'docker'">
      <path d="M2 12.5h17.6c.9-1.4 2.4-1.7 3.4-1.4-.3 1-1.1 1.6-1.9 1.8C20 18 15.6 20 10.6 20 5.4 20 2.4 16.6 2 12.5z" />
      <path d="M4 9h3v3H4zM7.5 9h3v3h-3zM11 9h3v3h-3zM7.5 5.5h3v3h-3zM11 5.5h3v3h-3zM14.5 9h3v3h-3z" />
    </g>
    <!-- Laravel: bloques isométricos -->
    <g v-else-if="id === 'laravel'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
      <path d="M3 6l4-2 4 2v9l5 3 4-2v-4l-4-2-4 2" />
      <path d="M3 6v9l8 5M7 8v8M11 6L7 8M3 6l4 2" />
    </g>
    <!-- Botmaker: cabeza de bot -->
    <g v-else-if="id === 'botmaker'">
      <path d="M11 2h2v3h-2z" />
      <path d="M5 7h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm3 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
    </g>
    <!-- Seguridad: escudo -->
    <path v-else d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5zm0 2.2V19.8c3.4-1.5 6-5 6-8.8V6.4z" />
  </svg>
</template>

<script setup lang="ts">
import type { CapabilityId } from '~/data/portfolio'

defineProps<{ id: CapabilityId }>()
</script>
