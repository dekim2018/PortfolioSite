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
  <article v-if="project">
    <header>
      <p class="text-[0.9375rem] text-mute">Portfolio</p>
      <h1 class="mt-3 text-4xl font-bold leading-[1.2] tracking-tight sm:text-[2.75rem]">{{ project.title }}</h1>
      <p class="mt-8 border-l-[3px] border-hairline pl-5 text-lg leading-relaxed text-ink">
        {{ project.description }}
      </p>

      <dl class="mt-8 grid gap-x-6 gap-y-3 rounded-card border border-hairline bg-canvas-soft p-6 text-[0.9375rem] sm:grid-cols-[4.5rem_1fr]">
        <dt class="font-semibold text-ink">기간</dt>
        <dd>{{ project.period }}</dd>
        <dt class="font-semibold text-ink">역할</dt>
        <dd>{{ project.role }}</dd>
        <dt class="font-semibold text-ink">기술</dt>
        <dd><TagList :items="project.stack" /></dd>
        <template v-if="project.github || project.demo">
          <dt class="font-semibold text-ink">링크</dt>
          <dd class="flex gap-4">
            <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="font-medium text-accent hover:underline">GitHub</a>
            <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" class="font-medium text-accent hover:underline">Demo</a>
          </dd>
        </template>
      </dl>
    </header>

    <ContentRenderer :value="project" class="prose mt-12" />

    <div class="no-print mt-16 border-t border-hairline pt-6">
      <NuxtLink to="/projects" class="text-sm font-semibold text-accent hover:underline">← 프로젝트 목록으로</NuxtLink>
    </div>
  </article>
</template>
