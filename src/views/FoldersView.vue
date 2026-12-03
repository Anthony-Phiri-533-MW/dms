<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFoldersStore } from '@/stores/folders'
import { useDocumentsStore } from '@/stores/documents'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { formatDate } from '@/utils/format'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'

const router = useRouter()
const foldersStore = useFoldersStore()
const docsStore = useDocumentsStore()
const authStore = useAuthStore()
const uiStore = useUiStore()

const showCreateModal = ref(false)
const newFolderName = ref('')
const showDeleteDialog = ref(false)
const deleteTarget = ref<string | null>(null)

function handleCreate(): void {
  if (!newFolderName.value.trim() || !authStore.currentUser) return
  foldersStore.addFolder({
    name: newFolderName.value.trim(),
    parentId: null,
    createdBy: authStore.currentUser.id,
  })
  uiStore.toast('Folder created', 'success')
  newFolderName.value = ''
  showCreateModal.value = false
}

function confirmDelete(id: string): void {
  deleteTarget.value = id
  showDeleteDialog.value = true
}

function handleDelete(): void {
  if (!deleteTarget.value) return
  foldersStore.deleteFolder(deleteTarget.value)
  uiStore.toast('Folder deleted', 'success')
  showDeleteDialog.value = false
  deleteTarget.value = null
}

function getDocCount(folderId: string): number {
  return docsStore.documents.filter((d) => d.folderId === folderId && !d.trashed).length
}
</script>

<template>
  <div class="folders-page">
    <div class="folders-header">
      <div>
        <h2 class="folders-title">Folders</h2>
        <p class="folders-desc">Organize your documents into folders</p>
      </div>
      <AppButton @click="showCreateModal = true">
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
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          <line x1="12" y1="11" x2="12" y2="17" />
          <line x1="9" y1="14" x2="15" y2="14" />
        </svg>
        New folder
      </AppButton>
    </div>

    <div v-if="foldersStore.folders.length > 0" class="folders-grid">
      <div
        v-for="folder in foldersStore.rootFolders"
        :key="folder.id"
        class="folder-card"
        @click="router.push(`/folders/${folder.id}`)"
      >
        <div class="folder-card-top">
          <div class="folder-icon" :style="{ color: folder.color }">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
              />
            </svg>
          </div>
          <div class="folder-card-actions" @click.stop>
            <button
              class="btn btn-icon btn-ghost btn-sm"
              @click="confirmDelete(folder.id)"
              title="Delete folder"
            >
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
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>
        <h3 class="folder-card-name">{{ folder.name }}</h3>
        <div class="folder-card-meta">
          <span
            >{{ getDocCount(folder.id) }} document{{
              getDocCount(folder.id) !== 1 ? 's' : ''
            }}</span
          >
          <span class="folder-card-dot"></span>
          <span>{{ formatDate(folder.createdAt) }}</span>
        </div>
      </div>
    </div>

    <AppEmptyState
      v-else
      title="No folders yet"
      description="Create your first folder to start organizing documents."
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
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      </template>
      <template #action>
        <AppButton @click="showCreateModal = true">Create folder</AppButton>
      </template>
    </AppEmptyState>

    <AppModal :open="showCreateModal" title="Create folder" @close="showCreateModal = false">
      <AppInput
        v-model="newFolderName"
        label="Folder name"
        placeholder="e.g. Contracts, Reports"
        @keydown.enter="handleCreate"
      />
      <template #footer>
        <AppButton variant="secondary" @click="showCreateModal = false">Cancel</AppButton>
        <AppButton :disabled="!newFolderName.trim()" @click="handleCreate">Create</AppButton>
      </template>
    </AppModal>

    <AppConfirmDialog
      :open="showDeleteDialog"
      title="Delete folder"
      message="This will remove the folder. Documents inside will not be deleted."
      @confirm="handleDelete"
      @cancel="showDeleteDialog = false"
    />
  </div>
</template>

<style scoped>
.folders-page {
  max-width: 1100px;
  margin: 0 auto;
}

.folders-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
}

.folders-title {
  font-size: 1.3rem;
  font-weight: 700;
}

.folders-desc {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.folders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.folder-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-lg);
  padding: 18px;
  cursor: pointer;
  transition: all var(--transition);
}

.folder-card:hover {
  border-color: var(--c-border-strong);
  box-shadow: var(--shadow-sm);
}

.folder-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
}

.folder-icon {
  opacity: 0.8;
}

.folder-card-actions {
  opacity: 0;
  transition: opacity var(--transition);
}

.folder-card:hover .folder-card-actions {
  opacity: 1;
}

.folder-card-name {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.folder-card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: var(--c-text-tertiary);
}

.folder-card-dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--c-text-tertiary);
}
</style>
