<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="contact" class="border-t border-zinc-200 py-16 dark:border-zinc-800">
    <SectionTitle eyebrow="Contact" title="연락처" />
    <ul class="grid gap-3 sm:grid-cols-2">
      <li v-for="c in profile.contacts" :key="c.label">
        <a
          :href="c.href"
          target="_blank"
          rel="noopener"
          class="flex items-center justify-between rounded-xl border border-zinc-200 px-5 py-4 transition hover:border-accent dark:border-zinc-800"
        >
          <span class="text-sm font-semibold text-zinc-900 dark:text-white">{{ c.label }}</span>
          <span class="truncate pl-4 text-sm text-zinc-600 dark:text-zinc-400">{{ c.text }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>
