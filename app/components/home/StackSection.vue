<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="stack" class="border-t border-zinc-200 py-16 dark:border-zinc-800">
    <SectionTitle eyebrow="Skills" title="기술 스택" />
    <dl class="grid gap-6 sm:grid-cols-2">
      <div v-for="g in profile.stack" :key="g.category">
        <dt class="mb-2 text-sm font-semibold text-zinc-900 dark:text-white">{{ g.category }}</dt>
        <dd><TagList :items="g.items" /></dd>
      </div>
    </dl>
  </section>
</template>
