<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'
import AppDropdown from '@/components/common/AppDropdown.vue'

const route = useRoute()
const router = useRouter()
const uiStore = useUiStore()
const authStore = useAuthStore()

const searchQuery = ref('')

const pageTitle = computed(() => {
  const name = route.name as string
  const titles: Record<string, string> = {
    dashboard: 'Dashboard',
    documents: 'All Documents',
    starred: 'Starred Documents',
    trash: 'Trash',
    'document-detail': 'Document Details',
    folders: 'Folders',
    'folder-detail': 'Folder',
    activity: 'Activity Log',
    settings: 'Settings',
  }
  return titles[name] ?? 'Dokflow'
})

function handleSearch(): void {
  if (searchQuery.value.trim()) {
    router.push({ name: 'documents', query: { q: searchQuery.value.trim() } })
  }
}

function logout(): void {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="header">
    <div class="header-left">
      <button class="btn btn-icon btn-ghost mobile-menu" @click="uiStore.toggleMobileSidebar()">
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
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
      <h1 class="header-title">{{ pageTitle }}</h1>
    </div>

    <div class="header-center">
      <form class="search-bar" @submit.prevent="handleSearch">
        <svg
          class="search-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="Search documents..."
        />
      </form>
    </div>

    <div class="header-right">
      <AppDropdown align="right">
        <template #trigger>
          <button class="avatar-btn">
            <div class="avatar">{{ authStore.currentUser?.avatar ?? '?' }}</div>
            <span class="avatar-name">{{ authStore.currentUser?.name ?? 'User' }}</span>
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </template>
        <div class="dropdown-section">
          <div class="dropdown-user">
            <div class="avatar avatar--sm">{{ authStore.currentUser?.avatar ?? '?' }}</div>
            <div>
              <div class="dropdown-user-name">{{ authStore.currentUser?.name }}</div>
              <div class="dropdown-user-email">{{ authStore.currentUser?.email }}</div>
            </div>
          </div>
        </div>
        <div class="dropdown-divider" />
        <button class="dropdown-item" @click="router.push('/settings')">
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
            <circle cx="12" cy="12" r="3" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
            />
          </svg>
          Settings
        </button>
        <button class="dropdown-item dropdown-item--danger" @click="logout">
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
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sign out
        </button>
      </AppDropdown>
    </div>
  </header>
</template>

<style scoped>
.header {
  height: var(--header-h);
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 16px;
  position: sticky;
  top: 0;
  z-index: 40;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mobile-menu {
  display: none;
}

.header-title {
  font-size: 1.15rem;
  font-weight: 600;
  white-space: nowrap;
}

.header-center {
  flex: 1;
  max-width: 400px;
  margin: 0 auto;
}

.search-bar {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--c-text-tertiary);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 7px 12px 7px 34px;
  border: 1px solid var(--c-border);
  border-radius: var(--r-md);
  background: var(--c-background);
  color: var(--c-text);
  font-size: 0.9rem;
  outline: none;
  transition: all var(--transition);
}

.search-input:focus {
  background: var(--c-surface);
  border-color: var(--c-accent);
  box-shadow: 0 0 0 3px var(--c-accent-light);
}

.search-input::placeholder {
  color: var(--c-text-tertiary);
}

.header-right {
  display: flex;
  align-items: center;
}

.avatar-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: var(--r-md);
  transition: background var(--transition);
}

.avatar-btn:hover {
  background: var(--c-background);
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--c-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
}

.avatar--sm {
  width: 28px;
  height: 28px;
  font-size: 0.7rem;
}

.avatar-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--c-text);
}

.dropdown-section {
  padding: 8px;
}

.dropdown-user {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px;
}

.dropdown-user-name {
  font-weight: 600;
  font-size: 0.875rem;
}

.dropdown-user-email {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
}

.dropdown-divider {
  height: 1px;
  background: var(--c-border);
  margin: 4px 0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 8px;
  border-radius: var(--r-sm);
  font-size: 0.875rem;
  color: var(--c-text-secondary);
  transition: all var(--transition);
}

.dropdown-item:hover {
  background: var(--c-background);
  color: var(--c-text);
}

.dropdown-item--danger:hover {
  background: var(--c-danger-light);
  color: var(--c-danger);
}

@media (max-width: 768px) {
  .mobile-menu {
    display: flex;
  }

  .avatar-name {
    display: none;
  }

  .header-center {
    display: none;
  }

  .header {
    padding: 0 16px;
  }
}
</style>
