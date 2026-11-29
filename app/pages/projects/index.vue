<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

useSeoMeta({
  title: 'Portfolio',
  description: '프로젝트별로 문제, 검토한 선택지, 해결, 결과를 정리했습니다.'
})
</script>

<template>
  <div>
    <header class="pb-10">
      <p class="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Portfolio</p>
      <h1 class="mt-3 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
        문제에서 결과까지,<br>
        <span class="text-accent">근거와 함께 정리했습니다.</span>
      </h1>
      <p class="mt-6 max-w-2xl text-lg leading-relaxed">
        프로젝트를 누르면 문제와 배경, 검토한 선택지, 해결 과정, 결과를 담은 상세 페이지로 이동합니다.
      </p>
    </header>

    <div class="grid gap-5">
      <ProjectCard v-for="p in projects" :key="p.path" :project="p" />
    </div>
  </div>
</template>
