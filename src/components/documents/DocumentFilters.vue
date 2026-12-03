<script setup lang="ts">
import { useDocumentsStore } from '@/stores/documents'
import { useFoldersStore } from '@/stores/folders'

const docsStore = useDocumentsStore()
const foldersStore = useFoldersStore()

function toggleTag(tag: string): void {
  const idx = docsStore.filters.tags.indexOf(tag)
  if (idx === -1) {
    docsStore.filters.tags.push(tag)
  } else {
    docsStore.filters.tags.splice(idx, 1)
  }
}
</script>

<template>
  <div class="filters">
    <div class="filters-row">
      <div class="filter-group">
        <label class="filter-label">Type</label>
        <select v-model="docsStore.filters.type" class="form-select filter-select">
          <option :value="null">All types</option>
          <option v-for="t in docsStore.allTypes" :key="t" :value="t">
            {{ t.toUpperCase() }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label class="filter-label">Folder</label>
        <select v-model="docsStore.filters.folderId" class="form-select filter-select">
          <option :value="null">All folders</option>
          <option v-for="f in foldersStore.folders" :key="f.id" :value="f.id">
            {{ f.name }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label class="filter-label">Sort by</label>
        <select v-model="docsStore.filters.sortField" class="form-select filter-select">
          <option value="updatedAt">Last modified</option>
          <option value="createdAt">Date created</option>
          <option value="name">Name</option>
          <option value="size">Size</option>
          <option value="type">Type</option>
        </select>
      </div>

      <button
        class="btn btn-secondary btn-sm"
        @click="
          docsStore.filters.sortOrder = docsStore.filters.sortOrder === 'asc' ? 'desc' : 'asc'
        "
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
          :style="{ transform: docsStore.filters.sortOrder === 'asc' ? 'rotate(180deg)' : '' }"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
        {{ docsStore.filters.sortOrder === 'asc' ? 'Ascending' : 'Descending' }}
      </button>
    </div>

    <div v-if="docsStore.allTags.length > 0" class="filter-tags">
      <span class="filter-label">Tags:</span>
      <button
        v-for="tag in docsStore.allTags"
        :key="tag"
        :class="['filter-tag', { 'filter-tag--active': docsStore.filters.tags.includes(tag) }]"
        @click="toggleTag(tag)"
      >
        {{ tag }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filters-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filter-label {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--c-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.filter-select {
  min-width: 140px;
  padding: 6px 28px 6px 10px;
  font-size: 0.85rem;
}

.filter-tags {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.filter-tag {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  background: var(--c-background-alt);
  color: var(--c-text-secondary);
  border: 1px solid transparent;
  transition: all var(--transition);
}

.filter-tag:hover {
  border-color: var(--c-border-strong);
}

.filter-tag--active {
  background: var(--c-accent-light);
  color: var(--c-accent);
  border-color: var(--c-accent);
}
</style>
