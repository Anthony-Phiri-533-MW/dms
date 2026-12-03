<script setup lang="ts">
import { computed } from 'vue'
import { useActivityStore } from '@/stores/activity'
import { formatDate } from '@/utils/format'

const activityStore = useActivityStore()

const recentItems = computed(() => activityStore.recentActivities.slice(0, 8))

const actionLabels: Record<string, string> = {
  upload: 'uploaded',
  create: 'created',
  edit: 'edited',
  delete: 'deleted',
  move: 'moved',
  download: 'downloaded',
  trash: 'trashed',
  restore: 'restored',
}

const actionColors: Record<string, string> = {
  upload: 'var(--c-accent)',
  create: 'var(--c-success)',
  edit: 'var(--c-info)',
  delete: 'var(--c-danger)',
  move: 'var(--c-warning)',
  download: 'var(--c-text-secondary)',
  trash: 'var(--c-warning)',
  restore: 'var(--c-success)',
}
</script>

<template>
  <div class="activity-list">
    <div v-for="item in recentItems" :key="item.id" class="activity-item">
      <div
        class="activity-dot"
        :style="{ background: actionColors[item.action] ?? 'var(--c-text-tertiary)' }"
      />
      <div class="activity-content">
        <p class="activity-text">
          <span class="activity-user">{{ item.userName }}</span>
          {{ actionLabels[item.action] ?? item.action }}
          <span class="activity-doc">{{ item.documentName }}</span>
        </p>
        <span class="activity-time">{{ formatDate(item.timestamp) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.activity-list {
  display: flex;
  flex-direction: column;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--c-border);
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-text {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  line-height: 1.4;
}

.activity-user {
  font-weight: 600;
  color: var(--c-text);
}

.activity-doc {
  font-weight: 500;
  color: var(--c-text);
}

.activity-time {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}
</style>
