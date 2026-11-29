<script setup lang="ts">
import { profile } from '~/data/profile'

const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

useSeoMeta({
  title: profile.role,
  description: profile.headline,
  ogTitle: `${profile.name} | ${profile.role}`,
  ogDescription: profile.headline
})
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeAboutSection />
    <section id="projects" class="border-t border-zinc-200 py-16 dark:border-zinc-800">
      <SectionTitle eyebrow="Projects" title="프로젝트" />
      <div class="grid gap-6">
        <HomeProjectCard v-for="p in projects" :key="p.path" :project="p" />
      </div>
    </section>
    <HomeStackSection />
    <HomeCareerSection />
    <HomeContactSection />
  </div>
</template>
