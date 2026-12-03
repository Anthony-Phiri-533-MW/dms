<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDocumentsStore } from '@/stores/documents'
import { useUiStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const docsStore = useDocumentsStore()
const uiStore = useUiStore()

const navItems = computed(() => [
  { name: 'Dashboard', path: '/', icon: 'grid' },
  { name: 'All Documents', path: '/documents', icon: 'file', badge: docsStore.totalCount },
  { name: 'Starred', path: '/documents/starred', icon: 'star', badge: docsStore.starredCount },
  { name: 'Folders', path: '/folders', icon: 'folder' },
  { name: 'Activity', path: '/activity', icon: 'clock' },
])

const bottomItems = computed(() => [{ name: 'Settings', path: '/settings', icon: 'settings' }])

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function navigate(path: string): void {
  router.push(path)
  uiStore.closeMobileSidebar()
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-brand" @click="navigate('/')">
      <div class="sidebar-logo">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M12 18v-6" />
          <path d="m9 15 3-3 3 3" />
        </svg>
      </div>
      <div class="sidebar-brand-text">
        <span class="sidebar-brand-name">Dokflow</span>
        <span class="sidebar-brand-sub">Document Manager</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in navItems"
        :key="item.path"
        :class="['sidebar-link', { 'sidebar-link--active': isActive(item.path) }]"
        @click="navigate(item.path)"
      >
        <svg
          v-if="item.icon === 'grid'"
          class="sidebar-icon"
          width="18"
          height="18"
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
        <svg
          v-else-if="item.icon === 'file'"
          class="sidebar-icon"
          width="18"
          height="18"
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
        <svg
          v-else-if="item.icon === 'star'"
          class="sidebar-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          />
        </svg>
        <svg
          v-else-if="item.icon === 'folder'"
          class="sidebar-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
        <svg
          v-else-if="item.icon === 'clock'"
          class="sidebar-icon"
          width="18"
          height="18"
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
        <span class="sidebar-link-text">{{ item.name }}</span>
        <span v-if="item.badge" class="sidebar-badge">{{ item.badge }}</span>
      </button>
    </nav>

    <div class="sidebar-bottom">
      <button
        v-for="item in bottomItems"
        :key="item.path"
        :class="['sidebar-link', { 'sidebar-link--active': isActive(item.path) }]"
        @click="navigate(item.path)"
      >
        <svg
          v-if="item.icon === 'settings'"
          class="sidebar-icon"
          width="18"
          height="18"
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
        <span class="sidebar-link-text">{{ item.name }}</span>
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-w);
  height: 100vh;
  background: var(--c-surface);
  border-right: 1px solid var(--c-border);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 50;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  cursor: pointer;
  border-bottom: 1px solid var(--c-border);
}

.sidebar-logo {
  width: 32px;
  height: 32px;
  background: var(--c-accent);
  color: white;
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sidebar-brand-text {
  display: flex;
  flex-direction: column;
}

.sidebar-brand-name {
  font-weight: 700;
  font-size: 1rem;
  color: var(--c-text);
  line-height: 1.2;
}

.sidebar-brand-sub {
  font-size: 0.7rem;
  color: var(--c-text-tertiary);
  line-height: 1.2;
}

.sidebar-nav {
  flex: 1;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--r-md);
  color: var(--c-text-secondary);
  font-size: 0.925rem;
  font-weight: 450;
  transition: all var(--transition);
  text-align: left;
  width: 100%;
}

.sidebar-link:hover {
  background: var(--c-background);
  color: var(--c-text);
}

.sidebar-link--active {
  background: var(--c-accent-subtle);
  color: var(--c-accent);
}

.sidebar-link--active .sidebar-icon {
  color: var(--c-accent);
}

.sidebar-icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

.sidebar-link-text {
  flex: 1;
}

.sidebar-badge {
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--c-background-alt);
  color: var(--c-text-tertiary);
  padding: 1px 7px;
  border-radius: 999px;
  min-width: 20px;
  text-align: center;
}

.sidebar-link--active .sidebar-badge {
  background: var(--c-accent-light);
  color: var(--c-accent);
}

.sidebar-bottom {
  padding: 8px;
  border-top: 1px solid var(--c-border);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 200ms ease;
    box-shadow: none;
  }

  .sidebar.sidebar--mobile-open {
    transform: translateX(0);
    box-shadow: var(--shadow-xl);
  }
}
</style>
