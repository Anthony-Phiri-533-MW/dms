<script setup lang="ts">
import AppModal from './AppModal.vue'
import AppButton from './AppButton.vue'

defineProps<{
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  variant?: 'danger' | 'primary'
  loading?: boolean
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <AppModal :open="open" :title="title" max-width="400px" @close="emit('cancel')">
    <p class="confirm-message">{{ message }}</p>
    <template #footer>
      <AppButton variant="secondary" @click="emit('cancel')">Cancel</AppButton>
      <AppButton :variant="variant ?? 'danger'" :disabled="loading" @click="emit('confirm')">
        {{ loading ? 'Deleting...' : (confirmLabel ?? 'Delete') }}
      </AppButton>
    </template>
  </AppModal>
</template>

<style scoped>
.confirm-message {
  color: var(--c-text-secondary);
  line-height: 1.6;
}
</style>
