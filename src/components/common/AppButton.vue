<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>()

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    :class="['btn', `btn-${variant ?? 'primary'}`, `btn-${size ?? 'md'}`]"
    :disabled="disabled"
    :type="type ?? 'button'"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>
