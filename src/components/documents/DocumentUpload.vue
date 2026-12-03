<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDocumentsStore } from '@/stores/documents'
import { useFoldersStore } from '@/stores/folders'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { formatFileSize } from '@/utils/format'
import AppModal from '@/components/common/AppModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppInput from '@/components/common/AppInput.vue'

const props = defineProps<{
  open: boolean
  folderId?: string | null
}>()

const emit = defineEmits<{
  close: []
}>()

const docsStore = useDocumentsStore()
const foldersStore = useFoldersStore()
const authStore = useAuthStore()
const uiStore = useUiStore()

const selectedFiles = ref<File[]>([])
const description = ref('')
const tags = ref('')
const targetFolder = ref(props.folderId ?? '')
const isDragging = ref(false)

const canUpload = computed(() => selectedFiles.value.length > 0)

function onDragOver(e: DragEvent): void {
  e.preventDefault()
  isDragging.value = true
}

function onDragLeave(): void {
  isDragging.value = false
}

function onDrop(e: DragEvent): void {
  e.preventDefault()
  isDragging.value = false
  if (e.dataTransfer?.files) {
    addFiles(e.dataTransfer.files)
  }
}

function onFileSelect(e: Event): void {
  const input = e.target as HTMLInputElement
  if (input.files) {
    addFiles(input.files)
  }
}

function addFiles(fileList: FileList): void {
  for (const file of Array.from(fileList)) {
    if (!selectedFiles.value.find((f) => f.name === file.name)) {
      selectedFiles.value.push(file)
    }
  }
}

function removeFile(index: number): void {
  selectedFiles.value.splice(index, 1)
}

function handleUpload(): void {
  if (!authStore.currentUser) return
  for (const file of selectedFiles.value) {
    docsStore.addDocument({
      name: file.name,
      size: file.size,
      folderId: targetFolder.value || null,
      tags: tags.value
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      description: description.value,
      createdBy: authStore.currentUser.id,
    })
  }
  uiStore.toast(`${selectedFiles.value.length} file(s) uploaded successfully`, 'success')
  selectedFiles.value = []
  description.value = ''
  tags.value = ''
  emit('close')
}
</script>

<template>
  <AppModal :open="open" title="Upload Documents" max-width="560px" @close="emit('close')">
    <div
      :class="['dropzone', { 'dropzone--active': isDragging }]"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @drop="onDrop"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
      <p class="dropzone-text">Drag and drop files here, or</p>
      <label class="dropzone-link">
        browse files
        <input type="file" multiple class="sr-only" @change="onFileSelect" />
      </label>
    </div>

    <div v-if="selectedFiles.length > 0" class="selected-files">
      <div v-for="(file, i) in selectedFiles" :key="file.name" class="selected-file">
        <div class="selected-file-info">
          <span class="selected-file-name truncate">{{ file.name }}</span>
          <span class="selected-file-size">{{ formatFileSize(file.size) }}</span>
        </div>
        <button class="btn btn-icon btn-ghost btn-sm" @click="removeFile(i)">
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div class="upload-form">
      <div class="form-group">
        <label class="form-label">Folder</label>
        <select v-model="targetFolder" class="form-select">
          <option value="">No folder</option>
          <option v-for="f in foldersStore.folders" :key="f.id" :value="f.id">
            {{ f.name }}
          </option>
        </select>
      </div>

      <AppInput
        v-model="description"
        label="Description"
        placeholder="Brief description of the document(s)"
      />

      <AppInput
        v-model="tags"
        label="Tags"
        placeholder="Comma-separated tags (e.g. reports, finance)"
      />
    </div>

    <template #footer>
      <AppButton variant="secondary" @click="emit('close')">Cancel</AppButton>
      <AppButton :disabled="!canUpload" @click="handleUpload">
        Upload {{ selectedFiles.length > 0 ? `(${selectedFiles.length})` : '' }}
      </AppButton>
    </template>
  </AppModal>
</template>

<style scoped>
.dropzone {
  border: 2px dashed var(--c-border);
  border-radius: var(--r-lg);
  padding: 32px;
  text-align: center;
  color: var(--c-text-tertiary);
  transition: all var(--transition);
}

.dropzone--active {
  border-color: var(--c-accent);
  background: var(--c-accent-subtle);
  color: var(--c-accent);
}

.dropzone-text {
  margin-top: 8px;
  font-size: 0.9rem;
}

.dropzone-link {
  color: var(--c-accent);
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
}

.dropzone-link:hover {
  color: var(--c-accent-hover);
}

.selected-files {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 160px;
  overflow-y: auto;
}

.selected-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: var(--c-background);
  border-radius: var(--r-sm);
}

.selected-file-info {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.selected-file-name {
  font-size: 0.85rem;
  font-weight: 500;
}

.selected-file-size {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
  flex-shrink: 0;
}

.upload-form {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
