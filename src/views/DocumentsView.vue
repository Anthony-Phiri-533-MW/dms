<script setup lang="ts">
import { watch, onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDocumentsStore } from '@/stores/documents'
import { useFoldersStore } from '@/stores/folders'
import { useUiStore } from '@/stores/ui'
import DocumentCard from '@/components/documents/DocumentCard.vue'
import DocumentFilters from '@/components/documents/DocumentFilters.vue'
import DocumentUpload from '@/components/documents/DocumentUpload.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppButton from '@/components/common/AppButton.vue'

const route = useRoute()
const router = useRouter()
const docsStore = useDocumentsStore()
const foldersStore = useFoldersStore()
const uiStore = useUiStore()

const viewMode = ref<'grid' | 'list'>('grid')
const showFilters = ref(false)
const currentFolderId = ref<string | null>(null)
const showUpload = ref(false)

const currentFolder = computed(() => {
  if (!currentFolderId.value) return null
  return foldersStore.getFolderById(currentFolderId.value)
})

const folderPath = computed(() => {
  if (!currentFolderId.value) return []
  return foldersStore.getFolderPath(currentFolderId.value)
})

const pageTitle = computed(() => {
  if (route.name === 'starred') return 'Starred Documents'
  if (route.name === 'trash') return 'Trash'
  if (currentFolder.value) return currentFolder.value.name
  return 'All Documents'
})

function initFromRoute(): void {
  const isTrashed = route.name === 'trash'
  const isStarred = route.name === 'starred'
  const folderId = (route.name === 'folder-detail' ? (route.params.id as string) : null) ?? null

  currentFolderId.value = folderId
  docsStore.filters.trashed = isTrashed
  docsStore.filters.folderId = folderId
  docsStore.filters.search = (route.query.q as string) ?? ''

  if (isStarred) {
    docsStore.filters.folderId = null
  }
}

onMounted(initFromRoute)
watch(() => route.params, initFromRoute)

const documents = computed(() => {
  let docs = docsStore.filteredDocuments
  if (route.name === 'starred') {
    docs = docs.filter((d) => d.starred && !d.trashed)
  }
  return docs
})
</script>

<template>
  <div class="docs-page">
    <div class="docs-header">
      <div>
        <div v-if="folderPath.length > 0" class="breadcrumb">
          <button class="breadcrumb-link" @click="router.push('/folders')">Folders</button>
          <template v-for="(folder, i) in folderPath" :key="folder.id">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <button
              v-if="i < folderPath.length - 1"
              class="breadcrumb-link"
              @click="router.push(`/folders/${folder.id}`)"
            >
              {{ folder.name }}
            </button>
            <span v-else class="breadcrumb-current">{{ folder.name }}</span>
          </template>
        </div>
        <h2 class="docs-title">{{ pageTitle }}</h2>
        <p class="docs-count">
          {{ documents.length }} document{{ documents.length !== 1 ? 's' : '' }}
        </p>
      </div>

      <div class="docs-actions">
        <button class="btn btn-secondary btn-sm" @click="showFilters = !showFilters">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filters
        </button>

        <div class="view-toggle">
          <button
            :class="['btn btn-icon btn-ghost btn-sm', { 'view-active': viewMode === 'grid' }]"
            @click="viewMode = 'grid'"
            title="Grid view"
          >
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
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <button
            :class="['btn btn-icon btn-ghost btn-sm', { 'view-active': viewMode === 'list' }]"
            @click="viewMode = 'list'"
            title="List view"
          >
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
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
        </div>

        <AppButton v-if="!docsStore.filters.trashed" @click="showUpload = true">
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
        </AppButton>
      </div>
    </div>

    <Transition name="slide">
      <div v-if="showFilters" class="filters-panel">
        <DocumentFilters />
      </div>
    </Transition>

    <div v-if="documents.length > 0" :class="['docs-grid', `docs-grid--${viewMode}`]">
      <DocumentCard
        v-for="doc in documents"
        :key="doc.id"
        :document="doc"
        :view-mode="viewMode"
        @click="router.push(`/documents/${doc.id}`)"
      />
    </div>

    <AppEmptyState
      v-else
      :title="docsStore.filters.search ? 'No documents found' : 'No documents yet'"
      :description="
        docsStore.filters.search
          ? 'Try adjusting your search or filters.'
          : 'Upload your first document to get started.'
      "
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
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
      </template>
      <template #action>
        <AppButton
          v-if="!docsStore.filters.search && !docsStore.filters.trashed"
          @click="showUpload = true"
        >
          Upload Document
        </AppButton>
      </template>
    </AppEmptyState>

    <DocumentUpload :open="showUpload" :folder-id="currentFolderId" @close="showUpload = false" />
  </div>
</template>

<style scoped>
.docs-page {
  max-width: 1200px;
  margin: 0 auto;
}

.docs-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.docs-title {
  font-size: 1.3rem;
  font-weight: 700;
}

.docs-count {
  font-size: 0.85rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.docs-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.view-toggle {
  display: flex;
  border: 1px solid var(--c-border);
  border-radius: var(--r-md);
  overflow: hidden;
}

.view-active {
  background: var(--c-background-alt) !important;
  color: var(--c-text) !important;
}

.filters-panel {
  margin-bottom: 16px;
  padding: 16px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-lg);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}

.breadcrumb-link {
  font-size: 0.82rem;
  color: var(--c-text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: var(--r-xs);
}

.breadcrumb-link:hover {
  color: var(--c-accent);
  background: var(--c-background);
}

.breadcrumb-current {
  font-size: 0.82rem;
  color: var(--c-text);
  font-weight: 500;
}

.docs-grid {
  display: grid;
  gap: 12px;
}

.docs-grid--grid {
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

.docs-grid--list {
  grid-template-columns: 1fr;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 200ms ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
