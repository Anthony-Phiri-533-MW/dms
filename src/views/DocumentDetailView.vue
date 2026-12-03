<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDocumentsStore } from '@/stores/documents'
import { useFoldersStore } from '@/stores/folders'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { formatFullDate, formatFileSize, getFileTypeLabel } from '@/utils/format'
import AppButton from '@/components/common/AppButton.vue'
import AppBadge from '@/components/common/AppBadge.vue'
import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'

const route = useRoute()
const router = useRouter()
const docsStore = useDocumentsStore()
const foldersStore = useFoldersStore()
const authStore = useAuthStore()
const uiStore = useUiStore()

const doc = computed(() => docsStore.getDocumentById(route.params.id as string))
const folder = computed(() =>
  doc.value?.folderId ? foldersStore.getFolderById(doc.value.folderId) : null,
)
const uploader = computed(() => (doc.value ? authStore.getUserById(doc.value.createdBy) : null))

const showDeleteDialog = ref(false)
const showEditModal = ref(false)
const editName = ref('')
const editDescription = ref('')

function openEdit(): void {
  if (!doc.value) return
  editName.value = doc.value.name
  editDescription.value = doc.value.description
  showEditModal.value = true
}

function saveEdit(): void {
  if (!doc.value) return
  docsStore.updateDocument(doc.value.id, {
    name: editName.value,
    description: editDescription.value,
  })
  uiStore.toast('Document updated', 'success')
  showEditModal.value = false
}

function handleDelete(): void {
  if (!doc.value) return
  docsStore.deleteDocument(doc.value.id)
  uiStore.toast('Document deleted', 'success')
  router.push('/documents')
}

function handleTrash(): void {
  if (!doc.value) return
  docsStore.trashDocument(doc.value.id)
  uiStore.toast('Moved to trash', 'success')
  router.push('/documents')
}

function handleRestore(): void {
  if (!doc.value) return
  docsStore.restoreDocument(doc.value.id)
  uiStore.toast('Document restored', 'success')
}
</script>

<template>
  <div v-if="doc" class="detail-page">
    <div class="detail-header">
      <button class="btn btn-ghost btn-sm" @click="router.back()">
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
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back
      </button>

      <div class="detail-actions">
        <button
          :class="['btn btn-icon btn-ghost', { 'star-active': doc.starred }]"
          @click="docsStore.toggleStar(doc.id)"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            :fill="doc.starred ? 'currentColor' : 'none'"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            />
          </svg>
        </button>

        <template v-if="doc.trashed">
          <AppButton variant="secondary" @click="handleRestore">Restore</AppButton>
          <AppButton @click="showDeleteDialog = true">Delete permanently</AppButton>
        </template>
        <template v-else>
          <AppButton variant="secondary" @click="openEdit">Edit</AppButton>
          <AppButton variant="secondary" @click="handleTrash">Trash</AppButton>
        </template>
      </div>
    </div>

    <div class="detail-grid">
      <div class="detail-main">
        <div class="detail-preview card">
          <div class="card-body detail-preview-body">
            <div class="preview-icon" :style="{ color: '#64748b' }">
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
            </div>
            <h2 class="preview-name">{{ doc.name }}</h2>
            <p v-if="doc.description" class="preview-desc">{{ doc.description }}</p>

            <div class="preview-meta-grid">
              <div class="preview-meta-item">
                <span class="preview-meta-label">Type</span>
                <span class="preview-meta-value">{{ getFileTypeLabel(doc.type) }}</span>
              </div>
              <div class="preview-meta-item">
                <span class="preview-meta-label">Size</span>
                <span class="preview-meta-value">{{ formatFileSize(doc.size) }}</span>
              </div>
              <div class="preview-meta-item">
                <span class="preview-meta-label">Created</span>
                <span class="preview-meta-value">{{ formatFullDate(doc.createdAt) }}</span>
              </div>
              <div class="preview-meta-item">
                <span class="preview-meta-label">Last modified</span>
                <span class="preview-meta-value">{{ formatFullDate(doc.updatedAt) }}</span>
              </div>
              <div v-if="folder" class="preview-meta-item">
                <span class="preview-meta-label">Folder</span>
                <span class="preview-meta-value">{{ folder.name }}</span>
              </div>
              <div v-if="uploader" class="preview-meta-item">
                <span class="preview-meta-label">Uploaded by</span>
                <span class="preview-meta-value">{{ uploader.name }}</span>
              </div>
            </div>

            <div v-if="doc.tags.length > 0" class="preview-tags">
              <span class="preview-meta-label">Tags</span>
              <div class="preview-tag-list">
                <AppBadge v-for="tag in doc.tags" :key="tag" variant="default">{{ tag }}</AppBadge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-sidebar">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title-sm">Version History</h3>
          </div>
          <div class="card-body">
            <div v-if="doc.versions.length === 0" class="empty-versions">No versions recorded</div>
            <div v-else class="version-list">
              <div
                v-for="version in [...doc.versions].reverse()"
                :key="version.id"
                class="version-item"
              >
                <div class="version-dot" />
                <div class="version-info">
                  <div class="version-header">
                    <span class="version-num">v{{ version.version }}</span>
                    <span class="version-size">{{ formatFileSize(version.size) }}</span>
                  </div>
                  <p class="version-note">{{ version.note }}</p>
                  <span class="version-date">{{ formatFullDate(version.uploadedAt) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <AppConfirmDialog
      :open="showDeleteDialog"
      title="Delete document permanently"
      message="This action cannot be undone. The document and all its versions will be permanently removed."
      confirm-label="Delete permanently"
      @confirm="handleDelete"
      @cancel="showDeleteDialog = false"
    />

    <Teleport to="body">
      <div v-if="showEditModal" class="modal-backdrop" @click.self="showEditModal = false">
        <div class="modal-panel" style="max-width: 480px">
          <div class="modal-header">
            <h3 class="modal-title">Edit Document</h3>
            <button class="btn btn-icon btn-ghost" @click="showEditModal = false">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <div class="modal-body" style="display: flex; flex-direction: column; gap: 12px">
            <div class="form-group">
              <label class="form-label">Name</label>
              <input v-model="editName" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea
                v-model="editDescription"
                class="form-input"
                rows="3"
                style="resize: vertical"
              />
            </div>
          </div>
          <div class="modal-footer">
            <AppButton variant="secondary" @click="showEditModal = false">Cancel</AppButton>
            <AppButton @click="saveEdit">Save changes</AppButton>
          </div>
        </div>
      </div>
    </Teleport>
  </div>

  <div v-else class="not-found">
    <h2>Document not found</h2>
    <p>The document you are looking for does not exist or has been deleted.</p>
    <AppButton @click="router.push('/documents')">Back to documents</AppButton>
  </div>
</template>

<style scoped>
.detail-page {
  max-width: 1100px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.detail-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.star-active {
  color: var(--c-warning);
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 20px;
}

.detail-preview-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 32px 20px;
}

.preview-icon {
  margin-bottom: 16px;
  opacity: 0.6;
}

.preview-name {
  font-size: 1.2rem;
  font-weight: 600;
  word-break: break-word;
}

.preview-desc {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  margin-top: 6px;
  max-width: 480px;
  line-height: 1.5;
}

.preview-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 100%;
  max-width: 480px;
  margin-top: 24px;
  text-align: left;
}

.preview-meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.preview-meta-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--c-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.preview-meta-value {
  font-size: 0.9rem;
  color: var(--c-text);
}

.preview-tags {
  width: 100%;
  max-width: 480px;
  margin-top: 16px;
  text-align: left;
}

.preview-tag-list {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 6px;
}

.card-title-sm {
  font-size: 0.925rem;
  font-weight: 600;
}

.empty-versions {
  color: var(--c-text-tertiary);
  font-size: 0.9rem;
  padding: 12px 0;
}

.version-list {
  display: flex;
  flex-direction: column;
}

.version-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--c-border);
}

.version-item:last-child {
  border-bottom: none;
}

.version-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-accent);
  margin-top: 6px;
  flex-shrink: 0;
}

.version-info {
  flex: 1;
}

.version-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.version-num {
  font-weight: 600;
  font-size: 0.9rem;
}

.version-size {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}

.version-note {
  font-size: 0.85rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}

.version-date {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}

.not-found {
  text-align: center;
  padding: 60px 24px;
}

.not-found h2 {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.not-found p {
  color: var(--c-text-secondary);
  margin-bottom: 16px;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(15, 23, 42, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-panel {
  background: var(--c-surface);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--c-border);
}

.modal-title {
  font-size: 1.05rem;
  font-weight: 600;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--c-border);
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .detail-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>
