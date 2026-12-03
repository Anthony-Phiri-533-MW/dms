<script setup lang="ts">
import { computed } from 'vue'
import { useActivityStore } from '@/stores/activity'
import { useAuthStore } from '@/stores/auth'
import { formatFullDate, formatDate } from '@/utils/format'
import AppEmptyState from '@/components/common/AppEmptyState.vue'

const activityStore = useActivityStore()
const authStore = useAuthStore()

const allActivities = computed(() => activityStore.activities)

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

const actionIcons: Record<string, string> = {
  upload: 'upload',
  create: 'plus',
  edit: 'edit',
  delete: 'trash',
  move: 'move',
  download: 'download',
  trash: 'trash',
  restore: 'restore',
}

const actionColors: Record<string, string> = {
  upload: '#0d9488',
  create: '#16a34a',
  edit: '#2563eb',
  delete: '#dc2626',
  move: '#d97706',
  download: '#64748b',
  trash: '#d97706',
  restore: '#16a34a',
}

function getUserName(userId: string): string {
  return authStore.getUserById(userId)?.name ?? 'Unknown user'
}
</script>

<template>
  <div class="activity-page">
    <div class="activity-header">
      <h2 class="activity-title">Activity Log</h2>
      <p class="activity-desc">Track all document activity across your organization</p>
    </div>

    <div v-if="allActivities.length > 0" class="activity-timeline">
      <div v-for="item in allActivities" :key="item.id" class="timeline-item">
        <div class="timeline-line">
          <div
            class="timeline-dot"
            :style="{ background: actionColors[item.action] ?? '#64748b' }"
          />
        </div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-action" :style="{ color: actionColors[item.action] }">
              {{ actionLabels[item.action] ?? item.action }}
            </span>
            <span class="timeline-doc">{{ item.documentName }}</span>
          </div>
          <p v-if="item.details" class="timeline-details">{{ item.details }}</p>
          <div class="timeline-meta">
            <span class="timeline-user">{{ getUserName(item.userId) }}</span>
            <span class="timeline-sep">&middot;</span>
            <span class="timeline-time" :title="formatFullDate(item.timestamp)">{{
              formatDate(item.timestamp)
            }}</span>
          </div>
        </div>
      </div>
    </div>

    <AppEmptyState
      v-else
      title="No activity yet"
      description="Activity will appear here as users interact with documents."
    >
      <template #icon>
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </template>
    </AppEmptyState>
  </div>
</template>

<style scoped>
.activity-page {
  max-width: 800px;
  margin: 0 auto;
}

.activity-header {
  margin-bottom: 28px;
}

.activity-title {
  font-size: 1.3rem;
  font-weight: 700;
}

.activity-desc {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.activity-timeline {
  display: flex;
  flex-direction: column;
}

.timeline-item {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--c-border);
}

.timeline-item:last-child {
  border-bottom: none;
}

.timeline-line {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 4px;
}

.timeline-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.timeline-content {
  flex: 1;
  min-width: 0;
}

.timeline-header {
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
}

.timeline-action {
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: capitalize;
}

.timeline-doc {
  font-weight: 500;
  font-size: 0.9rem;
  color: var(--c-text);
}

.timeline-details {
  font-size: 0.85rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.timeline-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}

.timeline-user {
  font-weight: 500;
}

.timeline-sep {
  opacity: 0.5;
}
</style>
