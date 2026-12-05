<template>
  <div>
    <!-- ═══ PORTADA: nota principal + índice lateral ═══ -->
    <section id="front" class="scroll-mt-4 pt-4">
      <h2 class="headline front-headline print-in leading-[0.9] lg:text-center">
        {{ profile.headline }}
      </h2>
      <div class="mt-4 h-px bg-ink" />

      <div class="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-10">
        <!-- Nota principal -->
        <article class="lg:col-span-8">
          <div class="grid gap-8 sm:grid-cols-[minmax(0,15rem)_1fr]">
            <figure class="relative mx-auto w-full max-w-[15rem] sm:mx-0">
              <span class="tape -left-5 -top-2 -rotate-[24deg]" aria-hidden="true" />
              <span class="tape -bottom-3 -right-6 -rotate-[14deg]" aria-hidden="true" />
              <div class="halftone halftone--red aspect-[4/5] border-2 border-ink bg-paper p-1.5">
                <img :src="profile.portrait" :alt="`Portrait of ${profile.name}`" width="400" height="500" class="!h-full">
              </div>
              <figcaption class="mt-3 text-sm italic text-ink-faded">{{ profile.name }}, {{ profile.location }}</figcaption>
            </figure>

            <div class="max-w-[36rem]">
              <p class="drop-cap text-xl leading-[1.6]">{{ profile.lead }}</p>
              <p class="mt-5 text-[17px] leading-[1.7] text-ink-soft">
                Every project in this edition follows the same routine: a local environment anyone on the team can
                reproduce, code reviewed by a colleague before it ships, and a security checklist closed before go-live.
              </p>
              <NuxtLink to="/#work" class="read-more mt-6">
                Read the projects <HandArrow class="draw-in h-6 w-16" style="--delay: 1.1s" />
              </NuxtLink>
            </div>
          </div>

          <!-- Breves: también en esta edición -->
          <section aria-labelledby="briefs-title" class="mt-12 border-t-2 border-ink pt-5">
            <h2 id="briefs-title" class="headline text-2xl">Also in this edition</h2>
            <ul class="mt-5 grid gap-8 sm:grid-cols-3 sm:gap-10">
              <li v-for="p in projects" :key="p.slug" class="relative sm:[&:not(:first-child)]:before:absolute sm:[&:not(:first-child)]:before:-left-5 sm:[&:not(:first-child)]:before:inset-y-0 sm:[&:not(:first-child)]:before:w-px sm:[&:not(:first-child)]:before:bg-ink/30 sm:[&:not(:first-child)]:before:content-['']">
                <NuxtLink :to="`/proyectos/${p.slug}`" class="group block">
                  <div class="halftone halftone--reveal aspect-[16/9] border-2 border-ink">
                    <img :src="p.image" :alt="`Screenshot of ${p.title}`" width="800" height="500" loading="lazy">
                  </div>
                  <p class="mt-3 text-sm italic text-ink-soft">{{ p.kicker }}, {{ p.year }}</p>
                  <h3 class="headline mt-1 text-2xl [overflow-wrap:anywhere] group-hover:text-editorial">{{ p.title }}</h3>
                  <p class="mt-2 line-clamp-3 text-[15px] leading-snug">{{ p.summary }}</p>
                </NuxtLink>
              </li>
            </ul>
          </section>
        </article>

        <!-- Índice lateral -->
        <aside class="space-y-10 lg:col-span-4 lg:border-l lg:border-ink lg:pl-10">
          <section aria-labelledby="stack-title">
            <p class="script-note -rotate-2">Editorial</p>
            <h2 id="stack-title" class="headline mt-2 border-b-2 border-ink pb-2 text-4xl">The stack</h2>
            <dl class="mt-1">
              <div v-for="s in mainStack" :key="s.name" class="flex items-baseline justify-between gap-4 border-b border-ink/25 py-2.5">
                <dt class="headline text-3xl">{{ s.name }}</dt>
                <dd class="text-right text-sm italic text-ink-soft">{{ s.note }}</dd>
              </div>
            </dl>
          </section>

          <LiveWorkflowTicker />
        </aside>
      </div>
    </section>

    <!-- ═══ PROYECTOS ═══ -->
    <section id="work" class="mt-20 scroll-mt-4">
      <div class="rule-double" />
      <ProjectDeck class="pt-8" />
    </section>

    <!-- ═══ CLASIFICADOS + CRÓNICA ═══ -->
    <section class="mt-20">
      <div class="rule-double" />
      <div class="grid gap-14 pt-8 lg:grid-cols-12 lg:gap-10">
        <ClassifiedsAuditBox class="lg:col-span-7" />
        <NewsroomChronicle class="lg:col-span-5 lg:border-l lg:border-ink lg:pl-10" />
      </div>
    </section>

    <!-- ═══ CIERRE ═══ -->
    <section class="mt-20">
      <div class="rule-double" />
      <div class="grid gap-14 pt-8 lg:grid-cols-12 lg:gap-10">
        <CareerTimelineSection class="lg:col-span-7" />
        <LettersToEditor class="lg:col-span-5 lg:border-l lg:border-ink lg:pl-10" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { mainStack, profile, projects } from '~/data/portfolio'

useSeoMeta({
  title: `${profile.name} — ${profile.role} Portfolio`,
  ogTitle: `${profile.name} — ${profile.headline}`,
  description: profile.lead,
  ogDescription: profile.lead,
})
</script>
