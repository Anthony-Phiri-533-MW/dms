<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentsStore } from '@/stores/documents'
import { useFoldersStore } from '@/stores/folders'
import { useActivityStore } from '@/stores/activity'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { formatFileSize } from '@/utils/format'
import StatCard from '@/components/dashboard/StatCard.vue'
import RecentActivity from '@/components/dashboard/RecentActivity.vue'
import DocumentCard from '@/components/documents/DocumentCard.vue'

const router = useRouter()
const docsStore = useDocumentsStore()
const foldersStore = useFoldersStore()
const activityStore = useActivityStore()
const authStore = useAuthStore()
const uiStore = useUiStore()

const recentDocs = computed(() =>
  [...docsStore.documents]
    .filter((d) => !d.trashed)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6),
)

const greeting = computed(() => {
  const hour = new Date().getHours()
  const name = authStore.currentUser?.name.split(' ')[0] ?? 'there'
  if (hour < 12) return `Good morning, ${name}`
  if (hour < 17) return `Good afternoon, ${name}`
  return `Good evening, ${name}`
})

const storageUsed = computed(() => formatFileSize(docsStore.totalSize))
const storagePercent = computed(() =>
  Math.min((docsStore.totalSize / (5 * 1024 * 1024 * 1024)) * 100, 100),
)
</script>

<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <div>
        <h2 class="dashboard-greeting">{{ greeting }}</h2>
        <p class="dashboard-desc">Here is what is happening with your documents.</p>
      </div>
      <button class="btn btn-primary" @click="uiStore.openModal('upload')">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Upload
      </button>
    </div>

    <div class="stats-grid">
      <StatCard title="Total Documents" :value="docsStore.totalCount" subtitle="Across all folders">
        <template #icon>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
          </svg>
        </template>
      </StatCard>

      <StatCard
        title="Storage Used"
        :value="storageUsed"
        :subtitle="`${storagePercent.toFixed(1)}% of 5 GB`"
      >
        <template #icon>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
        </template>
      </StatCard>

      <StatCard
        title="Folders"
        :value="foldersStore.folders.length"
        subtitle="Organized categories"
      >
        <template #icon>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
        </template>
      </StatCard>

      <StatCard
        title="Recent Activity"
        :value="activityStore.activities.length"
        subtitle="Actions recorded"
      >
        <template #icon>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </template>
      </StatCard>
    </div>

    <div class="dashboard-grid">
      <div class="dashboard-section">
        <div class="section-header">
          <h3 class="section-title">Recent Documents</h3>
          <button class="btn btn-ghost btn-sm" @click="router.push('/documents')">View all</button>
        </div>
        <div class="recent-docs">
          <DocumentCard
            v-for="doc in recentDocs"
            :key="doc.id"
            :document="doc"
            @click="router.push(`/documents/${doc.id}`)"
          />
        </div>
      </div>

      <div class="dashboard-section">
        <div class="section-header">
          <h3 class="section-title">Activity</h3>
          <button class="btn btn-ghost btn-sm" @click="router.push('/activity')">View all</button>
        </div>
        <div class="card">
          <div class="card-body">
            <RecentActivity />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
}

.dashboard-greeting {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--c-text);
}

.dashboard-desc {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
}

.dashboard-section {
  min-width: 0;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 1.05rem;
  font-weight: 600;
}

.recent-docs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-header {
    flex-direction: column;
  }
}
</style>
