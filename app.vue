<template>
  <div class="min-h-screen overflow-x-clip">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn-press">Skip to content</a>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
      <NewspaperMasthead />
      <main id="main">
        <NuxtPage />
      </main>
      <footer class="rule-double mt-16 flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p class="dateline">© {{ year }} Braian D. Benitez — Printed with Nuxt, Tailwind & strong coffee.</p>
        <p class="dateline">Lanús Edition · All headers sealed</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
