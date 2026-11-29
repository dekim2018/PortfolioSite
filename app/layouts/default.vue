<script setup lang="ts">
import { profile } from '~/data/profile'

const menus = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Resume', to: '/resume' }
]
const year = new Date().getFullYear()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-10 border-b border-zinc-200/70 bg-white/80 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <nav class="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        <NuxtLink to="/" class="font-bold tracking-tight text-zinc-900 dark:text-white">
          {{ profile.name }}
        </NuxtLink>
        <ul class="flex items-center gap-1 text-sm sm:gap-2">
          <li v-for="m in menus" :key="m.to">
            <NuxtLink
              :to="m.to"
              class="rounded-md px-2.5 py-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              {{ m.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main class="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
      <slot />
    </main>

    <footer class="border-t border-zinc-200 dark:border-zinc-800">
      <div class="mx-auto flex max-w-4xl flex-col gap-2 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {{ year }} {{ profile.name }}</p>
        <ul class="flex gap-4">
          <li v-for="c in profile.contacts" :key="c.label">
            <a :href="c.href" target="_blank" rel="noopener" class="hover:text-zinc-900 dark:hover:text-white">{{ c.label }}</a>
          </li>
        </ul>
      </div>
    </footer>
  </div>
</template>
