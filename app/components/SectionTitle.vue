<script setup lang="ts">
defineProps<{ eyebrow: string, title: string }>()
</script>

<template>
  <div class="mb-6">
    <p class="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{{ eyebrow }}</p>
    <h2 class="mt-2 text-2xl font-bold tracking-tight text-ink">{{ title }}</h2>
  </div>
</template>
