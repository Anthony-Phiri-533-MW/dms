<script setup lang="ts">
import { useUiStore } from '@/stores/ui'
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'

const uiStore = useUiStore()
</script>

<template>
  <div class="app-layout">
    <AppSidebar :class="{ 'sidebar--mobile-open': uiStore.mobileSidebarOpen }" />

    <div
      v-if="uiStore.mobileSidebarOpen"
      class="mobile-overlay"
      @click="uiStore.closeMobileSidebar()"
    />

    <div class="app-main">
      <AppHeader />
      <main class="app-content">
        <slot />
      </main>
    </div>

    <div class="toast-container">
      <div v-for="t in uiStore.toasts" :key="t.id" :class="['toast', `toast-${t.type}`]">
        {{ t.message }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.app-main {
  flex: 1;
  margin-left: var(--sidebar-w);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-content {
  flex: 1;
  padding: 24px;
}

.mobile-overlay {
  display: none;
}

@media (max-width: 768px) {
  .app-main {
    margin-left: 0;
  }

  .mobile-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    z-index: 45;
  }
}
</style>
