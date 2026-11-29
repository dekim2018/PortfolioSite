<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="about" class="border-t border-zinc-200 py-16 dark:border-zinc-800">
    <SectionTitle eyebrow="About" title="소개" />
    <div class="max-w-2xl space-y-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
      <p v-for="(line, i) in profile.intro" :key="i">{{ line }}</p>
    </div>
  </section>
</template>
