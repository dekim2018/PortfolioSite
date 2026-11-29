<script setup lang="ts">
const route = useRoute()
const path = `/projects/${route.params.slug}`

const { data: project } = await useAsyncData(path, () =>
  queryCollection('projects').path(path).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: '프로젝트를 찾을 수 없습니다', fatal: true })
}

useSeoMeta({
  title: project.value.title,
  description: project.value.description,
  ogTitle: project.value.title,
  ogDescription: project.value.description
})
</script>

<template>
  <article v-if="project" class="py-12 sm:py-16">
    <NuxtLink to="/#projects" class="text-sm text-zinc-500 hover:text-accent">← 프로젝트 목록으로</NuxtLink>

    <header class="mt-6 border-b border-zinc-200 pb-8 dark:border-zinc-800">
      <h1 class="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">{{ project.title }}</h1>
      <p class="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{{ project.description }}</p>
      <dl class="mt-6 grid gap-3 text-sm sm:grid-cols-[6rem_1fr]">
        <dt class="font-semibold text-zinc-900 dark:text-white">기간</dt>
        <dd class="text-zinc-600 dark:text-zinc-400">{{ project.period }}</dd>
        <dt class="font-semibold text-zinc-900 dark:text-white">역할</dt>
        <dd class="text-zinc-600 dark:text-zinc-400">{{ project.role }}</dd>
        <dt class="font-semibold text-zinc-900 dark:text-white">기술</dt>
        <dd><TagList :items="project.stack" /></dd>
        <template v-if="project.github || project.demo">
          <dt class="font-semibold text-zinc-900 dark:text-white">링크</dt>
          <dd class="flex gap-4">
            <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="text-accent hover:underline">GitHub</a>
            <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" class="text-accent hover:underline">Demo</a>
          </dd>
        </template>
      </dl>
    </header>

    <ContentRenderer
      :value="project"
      class="prose prose-zinc mt-10 max-w-none dark:prose-invert prose-headings:tracking-tight prose-h2:mt-14 prose-h2:border-b prose-h2:border-zinc-200 prose-h2:pb-2 dark:prose-h2:border-zinc-800 prose-a:text-accent prose-img:rounded-xl"
    />

    <div class="mt-16 border-t border-zinc-200 pt-6 dark:border-zinc-800">
      <NuxtLink to="/#projects" class="text-sm font-semibold text-accent hover:underline">← 프로젝트 목록으로</NuxtLink>
    </div>
  </article>
</template>
