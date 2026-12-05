<template>
  <section id="letters" aria-labelledby="letters-title" class="scroll-mt-4">
    <h2 id="letters-title" class="font-marker text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">
      Letters to the editor<br>// direct dispatch
    </h2>
    <p class="script-note mt-1 text-right">Editorial ↓</p>

    <div class="relative mt-4 border-2 border-ink bg-paper p-4 shadow-stack sm:p-5">
      <span class="rubber-stamp absolute -right-2 -top-4 rotate-[8deg] bg-paper text-center text-sm leading-tight" aria-hidden="true">Postage<br>paid</span>

      <h3 class="headline text-3xl">Contact &amp; live assistant</h3>
      <p class="text-sm italic text-ink-soft">Write a letter or ask the assistant — answers come from my CV and projects.</p>

      <div class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        <!-- Carta -->
        <form class="space-y-2" @submit.prevent="sendLetter">
          <p class="font-headline text-xl uppercase">Write a letter</p>
          <label class="block">
            <span class="sr-only">Your name</span>
            <input v-model="letter.name" required maxlength="80" autocomplete="name" placeholder="Your name" class="field">
          </label>
          <label class="block">
            <span class="sr-only">Your email</span>
            <input v-model="letter.email" required type="email" maxlength="120" autocomplete="email" placeholder="Your email" class="field">
          </label>
          <label class="block">
            <span class="sr-only">Message</span>
            <textarea v-model="letter.message" required rows="4" maxlength="1500" placeholder="What are you building?" class="field resize-y" />
          </label>
          <button type="submit" class="btn-press w-full justify-center">Send letter</button>
          <p class="text-xs text-ink-faded">Opens your email app with the letter ready to send.</p>
        </form>

        <!-- Asistente + enlaces -->
        <div class="space-y-3">
          <p class="font-headline text-xl uppercase">Ask the assistant</p>
          <NewsroomBotWidget />
          <ul class="grid grid-cols-3 gap-2">
            <li v-for="l in links" :key="l.label">
              <a :href="l.href" v-bind="l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}" class="flex items-center justify-center border-2 border-ink py-1.5 font-headline text-sm uppercase hover:bg-ink hover:text-paper">
                {{ l.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Cupón del CV -->
      <a :href="profile.cv" download class="group relative mt-6 flex items-center justify-between border-2 border-dashed border-ink px-4 py-3 hover:bg-paper-dark">
        <svg viewBox="0 0 24 24" class="absolute -top-3 left-6 h-6 w-6 bg-paper" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1L20 20M8.1 15.9L20 4"/></svg>
        <span class="headline text-3xl group-hover:text-editorial">Download CV</span>
        <span class="text-sm italic">PDF, clip and keep</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/portfolio'

const letter = reactive({ name: '', email: '', message: '' })

const links = [
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, external: false },
]

function sendLetter() {
  const subject = `Letter to the editor — ${letter.name}`
  const body = `${letter.message}\n\n— ${letter.name} (${letter.email})`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<style scoped>
.field {
  @apply w-full border-2 border-ink bg-paper px-3 py-2 text-sm placeholder:text-ink-faded focus:bg-white focus:outline-none;
}
</style>
