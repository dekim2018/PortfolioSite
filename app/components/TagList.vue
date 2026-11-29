<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="flex flex-wrap gap-1.5">
    <li
      v-for="item in items"
      :key="item"
      class="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
    >
      {{ item }}
    </li>
  </ul>
</template>
