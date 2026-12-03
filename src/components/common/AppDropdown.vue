<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

defineProps<{
  align?: 'left' | 'right'
}>()

const open = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

function onClickOutside(e: MouseEvent): void {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div ref="dropdownRef" class="dropdown">
    <div class="dropdown-trigger" @click="open = !open">
      <slot name="trigger" />
    </div>
    <Transition name="dropdown">
      <div
        v-if="open"
        :class="['dropdown-menu', `dropdown-menu--${align ?? 'left'}`]"
        @click="open = false"
      >
        <slot />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
}

.dropdown-trigger {
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  z-index: 100;
  min-width: 160px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-lg);
  padding: 4px;
}

.dropdown-menu--right {
  right: 0;
}

.dropdown-menu--left {
  left: 0;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 100ms ease,
    transform 100ms ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
