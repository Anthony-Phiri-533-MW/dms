import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const sidebarOpen = ref(true)
  const mobileSidebarOpen = ref(false)
  const activeModal = ref<string | null>(null)
  const toasts = ref<Array<{ id: string; message: string; type: string }>>([])

  function toggleSidebar(): void {
    sidebarOpen.value = !sidebarOpen.value
  }

  function toggleMobileSidebar(): void {
    mobileSidebarOpen.value = !mobileSidebarOpen.value
  }

  function closeMobileSidebar(): void {
    mobileSidebarOpen.value = false
  }

  function openModal(name: string): void {
    activeModal.value = name
  }

  function closeModal(): void {
    activeModal.value = null
  }

  function toast(message: string, type = 'default'): void {
    const id = Date.now().toString(36)
    toasts.value.push({ id, message, type })
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, 3500)
  }

  return {
    sidebarOpen,
    mobileSidebarOpen,
    activeModal,
    toasts,
    toggleSidebar,
    toggleMobileSidebar,
    closeMobileSidebar,
    openModal,
    closeModal,
    toast,
  }
})
