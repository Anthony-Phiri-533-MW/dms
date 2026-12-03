<script setup lang="ts">
const model = defineModel<string | number>({ required: true })

defineProps<{
  label?: string
  placeholder?: string
  type?: string
  error?: string
  disabled?: boolean
  id?: string
}>()
</script>

<template>
  <div class="form-group">
    <label v-if="label" :for="id" class="form-label">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :disabled="disabled"
      class="form-input"
      :class="{ 'form-input--error': error }"
    />
    <span v-if="error" class="form-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.form-input--error {
  border-color: var(--c-danger);
}

.form-input--error:focus {
  box-shadow: 0 0 0 3px var(--c-danger-light);
}

.form-error {
  font-size: 0.8rem;
  color: var(--c-danger);
}
</style>
