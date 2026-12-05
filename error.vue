<template>
  <div class="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-4 text-center">
    <p class="kicker">Stop the press</p>
    <h1 class="headline mt-2 text-6xl">{{ error?.statusCode === 404 ? 'Story Not Found' : 'Printing Error' }}</h1>
    <p class="mt-4 font-masthead text-xl italic">{{ error?.statusCode }} — this page didn't make it to this edition.</p>
    <button class="btn-press mt-8" @click="clearError({ redirect: '/' })">← Back to front page</button>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>
