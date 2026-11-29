<script setup lang="ts">
// 사이드바 아래쪽의 다크 모드 전환 버튼과 인쇄 버튼
const isDark = ref(false)

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
})

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  try {
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }
  catch {
    // 저장소를 쓸 수 없는 환경에서는 이번 방문 동안만 유지한다
  }
}

function printPage() {
  window.print()
}

const button = 'flex h-10 w-10 items-center justify-center rounded-xl border border-hairline text-body transition-colors hover:border-accent hover:text-accent'
</script>

<template>
  <div class="flex gap-2">
    <button type="button" :class="button" :aria-label="isDark ? '라이트 모드로 전환' : '다크 모드로 전환'" @click="toggleTheme">
      <svg v-if="isDark" class="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg v-else class="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
    <button type="button" :class="button" aria-label="이 페이지 인쇄" @click="printPage">
      <svg class="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 9V3h10v6" />
        <rect x="3" y="9" width="18" height="8" rx="2" />
        <path d="M7 14h10v7H7z" />
      </svg>
    </button>
  </div>
</template>
