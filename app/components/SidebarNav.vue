<script setup lang="ts">
// 사이드바의 메뉴 트리. Portfolio 아래에 프로젝트를 나열하고,
// 프로젝트마다 본문의 h2 제목을 하위 항목으로 보여준다.
const emit = defineEmits<{ navigate: [] }>()
const route = useRoute()

const { data: projects } = await useAsyncData('nav-projects', () =>
  queryCollection('projects').order('order', 'ASC').select('path', 'title', 'body').all()
)

interface TocLink { id: string, depth: number, text: string }

const tree = computed(() =>
  (projects.value ?? []).map(p => ({
    path: p.path,
    title: p.title,
    topics: ((p.body?.toc?.links ?? []) as TocLink[]).filter(l => l.depth === 2)
  }))
)

// 정적 호스팅에서는 주소 끝에 /가 붙어 들어올 수 있어서 비교 전에 떼어 낸다
const currentPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const isResume = computed(() => currentPath.value === '/')
const isPortfolio = computed(() => currentPath.value.startsWith('/projects'))
const isProject = (path: string) => currentPath.value === path
const isTopic = (path: string, id: string) => isProject(path) && route.hash === `#${id}`

const topLink = 'block rounded-lg px-3 py-2 text-[1.0625rem] transition-colors'
const topIdle = 'text-body hover:bg-canvas-soft hover:text-ink'
const topActive = 'font-semibold text-accent'
</script>

<template>
  <nav aria-label="주 메뉴">
    <ul class="space-y-1">
      <li>
        <NuxtLink to="/" :class="[topLink, isResume ? topActive : topIdle]" @click="emit('navigate')">
          Resume
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/projects" :class="[topLink, isPortfolio ? topActive : topIdle]" @click="emit('navigate')">
          Portfolio
        </NuxtLink>

        <ul class="mt-1 ml-3 space-y-1 border-l border-hairline pl-3">
          <li v-for="p in tree" :key="p.path">
            <details open class="group">
              <summary class="flex cursor-pointer list-none items-start gap-1.5 rounded-lg py-1.5 pr-2 [&::-webkit-details-marker]:hidden">
                <svg class="mt-1.5 h-2.5 w-2.5 shrink-0 text-mute transition-transform group-open:rotate-90" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                  <path d="M3 1.5 7 5 3 8.5z" />
                </svg>
                <NuxtLink
                  :to="p.path"
                  class="text-[0.9375rem] leading-snug transition-colors"
                  :class="isProject(p.path) ? 'font-semibold text-accent' : 'text-body hover:text-ink'"
                  @click="emit('navigate')"
                >
                  {{ p.title }}
                </NuxtLink>
              </summary>

              <ul v-if="p.topics.length" class="mt-0.5 mb-2 ml-4 space-y-0.5">
                <li v-for="t in p.topics" :key="t.id">
                  <NuxtLink
                    :to="{ path: p.path, hash: `#${t.id}` }"
                    class="block border-l-2 py-1 pl-3 text-sm leading-snug transition-colors"
                    :class="isTopic(p.path, t.id)
                      ? 'border-accent font-medium text-accent'
                      : 'border-transparent text-mute hover:text-ink'"
                    @click="emit('navigate')"
                  >
                    {{ t.text }}
                  </NuxtLink>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>
