<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="flex flex-wrap gap-1.5">
    <li
      v-for="item in items"
      :key="item"
      class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent"
    >
      {{ item }}
    </li>
  </ul>
</template>
