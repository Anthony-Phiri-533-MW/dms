<script setup lang="ts">
defineProps<{
  title: string
  value: string | number
  subtitle?: string
  color?: string
}>()
</script>

<template>
  <div class="stat-card">
    <div class="stat-header">
      <span class="stat-title">{{ title }}</span>
      <div v-if="$slots.icon" class="stat-icon" :style="{ color: color ?? 'var(--c-accent)' }">
        <slot name="icon" />
      </div>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div v-if="subtitle" class="stat-subtitle">{{ subtitle }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-lg);
  padding: 20px;
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.stat-title {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--c-text-secondary);
}

.stat-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: currentColor;
  opacity: 0.1;
  position: absolute;
  right: 16px;
}

.stat-card {
  position: relative;
  overflow: hidden;
}

.stat-icon {
  position: absolute;
  right: 16px;
  top: 16px;
  opacity: 0.12;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--c-text);
  line-height: 1.2;
}

.stat-subtitle {
  font-size: 0.8rem;
  color: var(--c-text-tertiary);
  margin-top: 4px;
}
</style>
