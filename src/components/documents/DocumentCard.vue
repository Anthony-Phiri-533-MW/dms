<script setup lang="ts">
import { computed } from 'vue'
import type { Document } from '@/types'
import { formatFileSize, formatDate, getFileExtension } from '@/utils/format'
import { useDocumentsStore } from '@/stores/documents'

const props = defineProps<{
  document: Document
  viewMode?: 'grid' | 'list'
}>()

const emit = defineEmits<{
  click: []
}>()

const docsStore = useDocumentsStore()

const ext = computed(() => getFileExtension(props.document.name))

const typeColors: Record<string, string> = {
  pdf: '#dc2626',
  doc: '#2563eb',
  docx: '#2563eb',
  xls: '#16a34a',
  xlsx: '#16a34a',
  ppt: '#ea580c',
  pptx: '#ea580c',
  jpg: '#7c3aed',
  jpeg: '#7c3aed',
  png: '#7c3aed',
  csv: '#16a34a',
  zip: '#64748b',
  txt: '#64748b',
}

const typeColor = computed(() => typeColors[ext.value] ?? '#64748b')
</script>

<template>
  <div :class="['doc-card', `doc-card--${viewMode ?? 'grid'}`]" @click="emit('click')">
    <div class="doc-card-type" :style="{ background: typeColor + '10', color: typeColor }">
      <span class="doc-card-ext">{{ ext.toUpperCase() }}</span>
    </div>

    <div class="doc-card-body">
      <h4 class="doc-card-name truncate">{{ document.name }}</h4>
      <p v-if="viewMode !== 'list' && document.description" class="doc-card-desc truncate">
        {{ document.description }}
      </p>
    </div>

    <div class="doc-card-meta">
      <span class="doc-card-size">{{ formatFileSize(document.size) }}</span>
      <span class="doc-card-dot"></span>
      <span class="doc-card-date">{{ formatDate(document.updatedAt) }}</span>
    </div>

    <div v-if="document.tags.length > 0 && viewMode !== 'list'" class="doc-card-tags">
      <span v-for="tag in document.tags.slice(0, 2)" :key="tag" class="doc-card-tag">{{
        tag
      }}</span>
      <span v-if="document.tags.length > 2" class="doc-card-tag doc-card-tag--more"
        >+{{ document.tags.length - 2 }}</span
      >
    </div>

    <div class="doc-card-actions" @click.stop>
      <button
        :class="['btn btn-icon btn-ghost doc-star', { 'doc-star--active': document.starred }]"
        @click="docsStore.toggleStar(document.id)"
        :title="document.starred ? 'Unstar' : 'Star'"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          :fill="document.starred ? 'currentColor' : 'none'"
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
    </div>
  </div>
</template>

<style scoped>
.doc-card {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-lg);
  padding: 16px;
  cursor: pointer;
  transition: all var(--transition);
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
}

.doc-card:hover {
  border-color: var(--c-border-strong);
  box-shadow: var(--shadow-sm);
}

.doc-card--list {
  flex-direction: row;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
}

.doc-card-type {
  width: 40px;
  height: 40px;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.doc-card--list .doc-card-type {
  width: 36px;
  height: 36px;
}

.doc-card-ext {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.doc-card-body {
  flex: 1;
  min-width: 0;
}

.doc-card-name {
  font-size: 0.925rem;
  font-weight: 600;
  color: var(--c-text);
  line-height: 1.3;
}

.doc-card-desc {
  font-size: 0.82rem;
  color: var(--c-text-tertiary);
  margin-top: 2px;
  line-height: 1.3;
}

.doc-card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}

.doc-card-dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--c-text-tertiary);
}

.doc-card-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.doc-card-tag {
  padding: 1px 6px;
  border-radius: var(--r-xs);
  background: var(--c-background-alt);
  color: var(--c-text-secondary);
  font-size: 0.72rem;
  font-weight: 500;
}

.doc-card-tag--more {
  color: var(--c-text-tertiary);
}

.doc-card-actions {
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0;
  transition: opacity var(--transition);
}

.doc-card:hover .doc-card-actions {
  opacity: 1;
}

.doc-star--active {
  color: var(--c-warning);
  opacity: 1 !important;
}

.doc-card--list .doc-card-actions {
  position: static;
  opacity: 0;
}

.doc-card--list:hover .doc-card-actions {
  opacity: 1;
}
</style>
