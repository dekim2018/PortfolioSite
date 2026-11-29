<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section class="py-20 sm:py-28">
    <p class="text-sm font-semibold text-accent">{{ profile.role }}</p>
    <h1 class="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
      안녕하세요, {{ profile.name }}입니다.
    </h1>
    <p class="mt-5 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{{ profile.headline }}</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <NuxtLink to="/#projects" class="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
        프로젝트 보기
      </NuxtLink>
      <NuxtLink
        to="/resume"
        class="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        이력서
      </NuxtLink>
    </div>
  </section>
</template>
