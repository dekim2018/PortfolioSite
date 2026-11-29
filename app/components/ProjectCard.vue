<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{ project: ProjectsCollectionItem }>()
</script>

<template>
  <NuxtLink
    :to="project.path"
    class="group block rounded-card border border-hairline bg-canvas p-6 transition hover:border-accent sm:p-8"
  >
    <p class="text-xs font-semibold uppercase tracking-[0.14em] text-mute">{{ project.period }}</p>
    <h3 class="mt-2 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">{{ project.title }}</h3>
    <p class="mt-3 leading-relaxed text-body">{{ project.summary }}</p>
    <ul class="mt-4 space-y-1.5 text-[0.9375rem] text-body">
      <li v-for="h in project.highlights" :key="h" class="flex gap-2.5">
        <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        <span>{{ h }}</span>
      </li>
    </ul>
    <div class="mt-5">
      <TagList :items="project.stack" />
    </div>
    <p class="mt-6 text-sm font-semibold text-accent">자세히 보기 →</p>
  </NuxtLink>
</template>
