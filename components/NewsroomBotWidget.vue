<template>
  <div class="border-2 border-ink bg-paper-dark/60">
    <div ref="scroller" class="h-52 space-y-2 overflow-y-auto p-2.5" aria-live="polite" aria-label="Conversation with the assistant">
      <p
        v-for="(m, i) in messages"
        :key="i"
        class="max-w-[90%] px-2.5 py-1.5 text-sm leading-snug"
        :class="m.from === 'bot' ? 'border border-ink bg-paper' : 'ml-auto bg-ink text-paper'"
      >
        {{ m.text }}
      </p>
      <p v-if="loading" class="text-xs italic text-ink-faded">Writing an answer…</p>
    </div>

    <div class="flex flex-wrap gap-1 border-t border-ink/40 px-2 py-1.5">
      <button
        v-for="q in suggestions"
        :key="q"
        class="border border-ink/60 bg-paper px-1.5 text-xs hover:bg-ink hover:text-paper disabled:opacity-50"
        :disabled="loading"
        @click="send(q)"
      >
        {{ q }}
      </button>
    </div>

    <form class="flex border-t-2 border-ink" @submit.prevent="send(draft)">
      <label for="bot-input" class="sr-only">Question for the assistant</label>
      <input
        id="bot-input"
        v-model="draft"
        maxlength="300"
        autocomplete="off"
        placeholder="Ask about stack, projects…"
        class="min-w-0 flex-1 bg-paper px-2.5 py-2 text-sm placeholder:text-ink-faded focus:outline-none"
      >
      <button type="submit" class="bg-ink px-3 font-headline text-sm uppercase text-paper hover:bg-editorial disabled:opacity-50" :disabled="loading || !draft.trim()">
        Ask
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
interface Msg { from: 'bot' | 'user'; text: string }

const messages = ref<Msg[]>([
  { from: 'bot', text: 'Ask me about Braian’s stack, projects, experience or availability. English or Spanish.' },
])
const suggestions = ['Stack', 'Botmaker', '¿Dónde trabajás?', 'Available?']
const draft = ref('')
const loading = ref(false)
const scroller = ref<HTMLElement>()

async function send(text: string) {
  const q = text.trim()
  if (!q || loading.value) return
  messages.value.push({ from: 'user', text: q })
  draft.value = ''
  loading.value = true
  try {
    const res = await $fetch<{ answer: string }>('/api/bot', { method: 'POST', body: { message: q } })
    messages.value.push({ from: 'bot', text: res.answer })
  } catch {
    messages.value.push({ from: 'bot', text: 'The assistant is unavailable right now. Use the letter form or email instead.' })
  } finally {
    loading.value = false
    await nextTick()
    scroller.value?.scrollTo({ top: scroller.value.scrollHeight, behavior: 'smooth' })
  }
}
</script>
