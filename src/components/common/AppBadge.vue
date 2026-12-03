<script setup lang="ts">
defineProps<{
  variant?: 'default' | 'accent' | 'success' | 'danger' | 'warning' | 'info'
}>()
</script>

<template>
  <span :class="['badge', `badge-${variant ?? 'default'}`]">
    <slot />
  </span>
</template>
