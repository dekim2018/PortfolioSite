<script setup lang="ts">
import { profile } from '~/data/profile'

// 모바일에서는 사이드바를 접어 두고 상단 버튼으로 연다
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <div class="min-h-screen">
    <!-- 모바일 상단 바 -->
    <header class="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-hairline bg-canvas/90 px-5 backdrop-blur lg:hidden">
      <NuxtLink to="/" class="font-display text-lg font-bold text-ink">{{ profile.name }}</NuxtLink>
      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline text-ink"
        :aria-expanded="menuOpen"
        aria-controls="sidebar"
        :aria-label="menuOpen ? '메뉴 닫기' : '메뉴 열기'"
        @click="menuOpen = !menuOpen"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
          <path v-if="menuOpen" d="M6 6l12 12M18 6 6 18" />
          <path v-else d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </header>

    <div v-if="menuOpen" class="no-print fixed inset-0 z-30 bg-ink/30 lg:hidden" @click="menuOpen = false" />

    <!-- 사이드바: 위에는 이름과 이메일, 가운데는 메뉴 트리, 아래는 버튼 -->
    <aside
      id="sidebar"
      class="no-print fixed inset-y-0 left-0 z-40 flex w-80 max-w-[85vw] flex-col border-r border-hairline bg-canvas transition-transform duration-200 lg:translate-x-0"
      :class="menuOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="px-8 pt-12 pb-8">
        <NuxtLink to="/" class="font-display text-[1.75rem] font-bold leading-none tracking-tight text-ink">
          {{ profile.name }}
        </NuxtLink>
        <p class="mt-3 font-mono text-sm text-mute">{{ profile.roleEn }}</p>
        <a :href="`mailto:${profile.email}`" class="mt-1.5 block break-all text-sm text-body transition-colors hover:text-accent">
          {{ profile.email }}
        </a>
      </div>

      <div class="flex-1 overflow-y-auto px-5 pb-6">
        <SidebarNav @navigate="menuOpen = false" />
      </div>

      <div class="border-t border-hairline px-8 py-5">
        <SidebarActions />
      </div>
    </aside>

    <main class="print-full lg:pl-80">
      <div class="print-full mx-auto max-w-4xl px-5 py-10 sm:px-10 lg:px-16 lg:py-20">
        <slot />
      </div>
    </main>
  </div>
</template>
