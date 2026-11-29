<script setup lang="ts">
import { profile } from '~/data/profile'

// 첫 화면이 곧 이력서다
const { data: projects } = await useAsyncData('resume-projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

useSeoMeta({
  title: profile.role,
  description: profile.headline,
  ogTitle: `${profile.name} | ${profile.role}`,
  ogDescription: profile.headline
})

const section = 'border-t border-hairline py-10'
const row = 'grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6'
const period = 'pt-0.5 text-sm text-mute'
</script>

<template>
  <div>
    <header class="pb-12">
      <p class="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Resume</p>
      <h1 class="mt-3 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
        {{ profile.name }}<br>
        <span class="text-accent">{{ profile.role }}</span>
      </h1>
      <p class="mt-6 max-w-2xl border-l-[3px] border-hairline pl-5 text-lg leading-relaxed text-ink">
        {{ profile.headline }}
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          v-if="profile.resumePdf"
          :href="profile.resumePdf"
          download
          class="no-print inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
        >
          PDF 다운로드
        </a>
        <ul class="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <li v-for="c in profile.contacts" :key="c.label">
            <a :href="c.href" target="_blank" rel="noopener" class="text-body underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">{{ c.text }}</a>
          </li>
        </ul>
      </div>
    </header>

    <section :class="section">
      <SectionTitle eyebrow="About" title="소개" />
      <div class="space-y-3 leading-[1.8]">
        <p v-for="(line, i) in profile.intro" :key="i">{{ line }}</p>
      </div>
    </section>

    <section :class="section">
      <SectionTitle eyebrow="Skills" title="기술 스택" />
      <dl class="grid gap-5 sm:grid-cols-2">
        <div v-for="g in profile.stack" :key="g.category">
          <dt class="mb-2 text-sm font-semibold text-ink">{{ g.category }}</dt>
          <dd><TagList :items="g.items" /></dd>
        </div>
      </dl>
    </section>

    <section :class="section">
      <SectionTitle eyebrow="Experience" title="경력" />
      <ol class="space-y-8">
        <li v-for="c in profile.career" :key="c.period + c.organization" :class="row">
          <p :class="period">{{ c.period }}</p>
          <div>
            <h3 class="text-lg font-semibold">{{ c.organization }}</h3>
            <p class="text-sm text-mute">{{ c.role }}</p>
            <ul class="mt-2 list-disc space-y-1 pl-5 leading-relaxed marker:text-accent">
              <li v-for="d in c.description" :key="d">{{ d }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </section>

    <section :class="section">
      <SectionTitle eyebrow="Projects" title="프로젝트" />
      <ol class="space-y-4">
        <li v-for="p in projects" :key="p.path">
          <!-- 항목 전체를 누르면 프로젝트 상세 페이지로 이동한다 -->
          <NuxtLink
            :to="p.path"
            :class="row"
            class="group -mx-4 rounded-card px-4 py-4 transition-colors hover:bg-canvas-soft focus-visible:bg-canvas-soft focus-visible:outline-2 focus-visible:outline-accent"
          >
            <p :class="period">{{ p.period }}</p>
            <div>
              <h3 class="text-lg font-semibold transition-colors group-hover:text-accent">
                {{ p.title }}
                <span class="no-print ml-1 inline-block text-accent opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">→</span>
              </h3>
              <p class="text-sm text-mute">{{ p.role }}</p>
              <ul class="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-body marker:text-accent">
                <li v-for="h in p.highlights" :key="h">{{ h }}</li>
              </ul>
              <div class="mt-3"><TagList :items="p.stack" /></div>
            </div>
          </NuxtLink>
        </li>
      </ol>
    </section>

    <section :class="section">
      <SectionTitle eyebrow="Education" title="학력" />
      <ul class="space-y-4">
        <li v-for="e in profile.education" :key="e.name" :class="row">
          <p :class="period">{{ e.period }}</p>
          <div>
            <h3 class="text-lg font-semibold">{{ e.name }}</h3>
            <p class="text-sm text-mute">{{ e.detail }}</p>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
