<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{ project: ProjectsCollectionItem }>()
</script>

<template>
  <NuxtLink
    :to="project.path"
    class="group block rounded-2xl border border-zinc-200 p-6 transition hover:border-accent hover:shadow-sm dark:border-zinc-800 dark:hover:border-accent"
  >
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 class="text-xl font-bold text-zinc-900 group-hover:text-accent dark:text-white">{{ project.title }}</h3>
      <p class="text-sm text-zinc-500">{{ project.period }}</p>
    </div>
    <p class="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{{ project.summary }}</p>
    <ul class="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
      <li v-for="h in project.highlights" :key="h" class="flex gap-2">
        <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        <span>{{ h }}</span>
      </li>
    </ul>
    <div class="mt-5">
      <TagList :items="project.stack" />
    </div>
    <p class="mt-5 text-sm font-semibold text-accent">자세히 보기 →</p>
  </NuxtLink>
</template>
