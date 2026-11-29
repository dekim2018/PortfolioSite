<script setup lang="ts">
import { profile } from '~/data/profile'

const { data: projects } = await useAsyncData('resume-projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

useSeoMeta({
  title: '이력서',
  description: `${profile.name} ${profile.role} 이력서`
})
</script>

<template>
  <div class="py-12 sm:py-16">
    <header class="flex flex-col gap-4 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">{{ profile.name }}</h1>
        <p class="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{{ profile.role }}</p>
        <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <li v-for="c in profile.contacts" :key="c.label">
            <a :href="c.href" target="_blank" rel="noopener" class="text-zinc-600 hover:text-accent dark:text-zinc-400">{{ c.text }}</a>
          </li>
        </ul>
      </div>
      <a
        v-if="profile.resumePdf"
        :href="profile.resumePdf"
        download
        class="inline-flex w-fit items-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
      >
        PDF 다운로드
      </a>
    </header>

    <section class="py-8">
      <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">소개</h2>
      <div class="space-y-3 leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p v-for="(line, i) in profile.intro" :key="i">{{ line }}</p>
      </div>
    </section>

    <section class="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">경력</h2>
      <ol class="space-y-6">
        <li v-for="c in profile.career" :key="c.period + c.organization" class="grid gap-1 sm:grid-cols-[10rem_1fr]">
          <p class="text-sm text-zinc-500">{{ c.period }}</p>
          <div>
            <h3 class="font-semibold text-zinc-900 dark:text-white">{{ c.organization }} · {{ c.role }}</h3>
            <ul class="mt-1 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
              <li v-for="d in c.description" :key="d">{{ d }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </section>

    <section class="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">프로젝트</h2>
      <ol class="space-y-6">
        <li v-for="p in projects" :key="p.path" class="grid gap-1 sm:grid-cols-[10rem_1fr]">
          <p class="text-sm text-zinc-500">{{ p.period }}</p>
          <div>
            <h3 class="font-semibold text-zinc-900 dark:text-white">
              <NuxtLink :to="p.path" class="hover:text-accent">{{ p.title }}</NuxtLink>
            </h3>
            <p class="text-sm text-zinc-600 dark:text-zinc-400">{{ p.role }}</p>
            <ul class="mt-1 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
              <li v-for="h in p.highlights" :key="h">{{ h }}</li>
            </ul>
            <div class="mt-2"><TagList :items="p.stack" /></div>
          </div>
        </li>
      </ol>
    </section>

    <section class="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">기술 스택</h2>
      <dl class="grid gap-4 sm:grid-cols-2">
        <div v-for="g in profile.stack" :key="g.category">
          <dt class="mb-2 text-sm font-semibold text-zinc-900 dark:text-white">{{ g.category }}</dt>
          <dd><TagList :items="g.items" /></dd>
        </div>
      </dl>
    </section>

    <section class="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <h2 class="mb-4 text-xl font-bold text-zinc-900 dark:text-white">학력</h2>
      <ul class="space-y-2">
        <li v-for="e in profile.education" :key="e.name" class="grid gap-1 sm:grid-cols-[10rem_1fr]">
          <p class="text-sm text-zinc-500">{{ e.period }}</p>
          <p class="text-zinc-800 dark:text-zinc-200">{{ e.name }} · {{ e.detail }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>
