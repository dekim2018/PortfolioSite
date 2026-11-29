<script setup lang="ts">
defineProps<{ eyebrow: string, title: string }>()
</script>

<template>
  <div class="mb-8">
    <p class="text-sm font-semibold uppercase tracking-wider text-accent">{{ eyebrow }}</p>
    <h2 class="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">{{ title }}</h2>
  </div>
</template>
