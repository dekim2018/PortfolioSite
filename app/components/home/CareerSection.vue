<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="career" class="border-t border-zinc-200 py-16 dark:border-zinc-800">
    <SectionTitle eyebrow="Career" title="경력" />
    <ol class="space-y-8">
      <li v-for="c in profile.career" :key="c.period + c.organization" class="grid gap-2 sm:grid-cols-[10rem_1fr]">
        <p class="text-sm text-zinc-500">{{ c.period }}</p>
        <div>
          <h3 class="font-bold text-zinc-900 dark:text-white">{{ c.organization }}</h3>
          <p class="text-sm text-zinc-600 dark:text-zinc-400">{{ c.role }}</p>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
            <li v-for="d in c.description" :key="d">{{ d }}</li>
          </ul>
        </div>
      </li>
    </ol>
  </section>
</template>
