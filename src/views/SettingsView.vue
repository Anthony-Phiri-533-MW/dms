<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useDocumentsStore } from '@/stores/documents'
import { formatFileSize } from '@/utils/format'
import AppButton from '@/components/common/AppButton.vue'
import AppBadge from '@/components/common/AppBadge.vue'
import AppModal from '@/components/common/AppModal.vue'
import AppInput from '@/components/common/AppInput.vue'
import AppSelect from '@/components/common/AppSelect.vue'
import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'

const authStore = useAuthStore()
const uiStore = useUiStore()
const docsStore = useDocumentsStore()

const showAddUser = ref(false)
const showDeleteUser = ref(false)
const deleteTarget = ref<string | null>(null)
const newUser = ref({ name: '', email: '', role: 'viewer' as 'admin' | 'editor' | 'viewer' })

const orgName = ref('My Organization')

function clearData(): void {
  localStorage.clear()
  location.reload()
}

function handleAddUser(): void {
  if (!newUser.value.name.trim() || !newUser.value.email.trim()) return
  authStore.addUser({
    name: newUser.value.name.trim(),
    email: newUser.value.email.trim(),
    role: newUser.value.role,
  })
  uiStore.toast('User added', 'success')
  newUser.value = { name: '', email: '', role: 'viewer' }
  showAddUser.value = false
}

function confirmDeleteUser(id: string): void {
  deleteTarget.value = id
  showDeleteUser.value = true
}

function handleDeleteUser(): void {
  if (!deleteTarget.value) return
  authStore.removeUser(deleteTarget.value)
  uiStore.toast('User removed', 'success')
  showDeleteUser.value = false
  deleteTarget.value = null
}

const roleBadgeVariant: Record<string, string> = {
  admin: 'accent',
  editor: 'info',
  viewer: 'default',
}

const roleOptions = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]
</script>

<template>
  <div class="settings-page">
    <h2 class="settings-title">Settings</h2>

    <div class="settings-section">
      <h3 class="settings-section-title">Organization</h3>
      <div class="settings-card card">
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">Organization name</label>
            <input v-model="orgName" class="form-input" style="max-width: 360px" />
          </div>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header">
        <h3 class="settings-section-title">Team Members</h3>
        <AppButton size="sm" @click="showAddUser = true">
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
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
          Add member
        </AppButton>
      </div>

      <div class="card">
        <div class="card-body" style="padding: 0">
          <table class="members-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th style="width: 80px"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in authStore.users" :key="user.id">
                <td>
                  <div class="member-info">
                    <div class="avatar avatar--sm">{{ user.avatar }}</div>
                    <span class="member-name">{{ user.name }}</span>
                  </div>
                </td>
                <td class="member-email">{{ user.email }}</td>
                <td>
                  <AppBadge :variant="(roleBadgeVariant[user.role] as any) ?? 'default'">
                    {{ user.role }}
                  </AppBadge>
                </td>
                <td>
                  <button
                    v-if="user.id !== authStore.currentUser?.id"
                    class="btn btn-icon btn-ghost btn-sm"
                    title="Remove user"
                    @click="confirmDeleteUser(user.id)"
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
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <h3 class="settings-section-title">Storage</h3>
      <div class="card">
        <div class="card-body">
          <div class="storage-bar-wrapper">
            <div class="storage-bar">
              <div
                class="storage-bar-fill"
                :style="{
                  width: `${Math.min((docsStore.totalSize / (5 * 1024 * 1024 * 1024)) * 100, 100)}%`,
                }"
              />
            </div>
            <div class="storage-info">
              <span>{{ formatFileSize(docsStore.totalSize) }} used</span>
              <span>5 GB total</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <h3 class="settings-section-title">Danger Zone</h3>
      <div class="card card--danger">
        <div
          class="card-body"
          style="display: flex; align-items: center; justify-content: space-between"
        >
          <div>
            <p class="danger-title">Clear all data</p>
            <p class="danger-desc">
              Remove all documents, folders, and activity from local storage.
            </p>
          </div>
          <AppButton variant="danger" size="sm" @click="clearData">
            Clear data
          </AppButton>
        </div>
      </div>
    </div>

    <AppModal :open="showAddUser" title="Add team member" @close="showAddUser = false">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <AppInput v-model="newUser.name" label="Full name" placeholder="Jane Doe" />
        <AppInput
          v-model="newUser.email"
          label="Email"
          placeholder="jane@example.org"
          type="email"
        />
        <AppSelect v-model="newUser.role" label="Role" :options="roleOptions" />
      </div>
      <template #footer>
        <AppButton variant="secondary" @click="showAddUser = false">Cancel</AppButton>
        <AppButton :disabled="!newUser.name.trim() || !newUser.email.trim()" @click="handleAddUser"
          >Add</AppButton
        >
      </template>
    </AppModal>

    <AppConfirmDialog
      :open="showDeleteUser"
      title="Remove team member"
      message="This will remove the user from the organization. They will lose access immediately."
      @confirm="handleDeleteUser"
      @cancel="showDeleteUser = false"
    />
  </div>
</template>

<style scoped>
.settings-page {
  max-width: 800px;
  margin: 0 auto;
}

.settings-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 28px;
}

.settings-section {
  margin-bottom: 28px;
}

.settings-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.settings-section-title {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.settings-section-header .settings-section-title {
  margin-bottom: 0;
}

.members-table {
  width: 100%;
}

.members-table th {
  text-align: left;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--c-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--c-border);
}

.members-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--c-border);
  font-size: 0.9rem;
}

.members-table tr:last-child td {
  border-bottom: none;
}

.member-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.member-name {
  font-weight: 500;
}

.member-email {
  color: var(--c-text-secondary);
}

.storage-bar-wrapper {
  max-width: 480px;
}

.storage-bar {
  height: 8px;
  background: var(--c-background-alt);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.storage-bar-fill {
  height: 100%;
  background: var(--c-accent);
  border-radius: 4px;
  transition: width 300ms ease;
}

.storage-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--c-text-secondary);
}

.card--danger {
  border-color: var(--c-danger);
}

.danger-title {
  font-weight: 600;
  font-size: 0.925rem;
  color: var(--c-danger);
}

.danger-desc {
  font-size: 0.85rem;
  color: var(--c-text-secondary);
  margin-top: 2px;
}
</style>
