import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { getItem, setItem, removeItem } from '@/utils/storage'
import { generateId } from '@/utils/format'

const DEMO_USERS: User[] = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    email: 'sarah@example.org',
    role: 'admin',
    avatar: 'SC',
    createdAt: '2025-01-15T09:00:00Z',
  },
  {
    id: 'u2',
    name: 'James Okafor',
    email: 'james@example.org',
    role: 'editor',
    avatar: 'JO',
    createdAt: '2025-03-22T14:30:00Z',
  },
  {
    id: 'u3',
    name: 'Maria Santos',
    email: 'maria@example.org',
    role: 'viewer',
    avatar: 'MS',
    createdAt: '2025-06-01T11:15:00Z',
  },
]

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(getItem<User>('current_user'))
  const users = ref<User[]>(getItem<User[]>('users') ?? DEMO_USERS)

  const isAuthenticated = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  function login(email: string, _password: string): boolean {
    const user = users.value.find((u) => u.email === email)
    if (!user) return false
    currentUser.value = user
    setItem('current_user', user)
    return true
  }

  function logout(): void {
    currentUser.value = null
    removeItem('current_user')
  }

  function addUser(data: { name: string; email: string; role: User['role'] }): User {
    const user: User = {
      id: generateId(),
      name: data.name,
      email: data.email,
      role: data.role,
      avatar: data.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      createdAt: new Date().toISOString(),
    }
    users.value.push(user)
    setItem('users', users.value)
    return user
  }

  function removeUser(id: string): void {
    users.value = users.value.filter((u) => u.id !== id)
    setItem('users', users.value)
  }

  function updateUser(id: string, data: Partial<Pick<User, 'name' | 'role'>>): void {
    const user = users.value.find((u) => u.id === id)
    if (!user) return
    if (data.name) {
      user.name = data.name
      user.avatar = data.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    }
    if (data.role) user.role = data.role
    setItem('users', users.value)
    if (currentUser.value?.id === id) {
      currentUser.value = { ...user }
      setItem('current_user', user)
    }
  }

  function getUserById(id: string): User | undefined {
    return users.value.find((u) => u.id === id)
  }

  return {
    currentUser,
    users,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    addUser,
    removeUser,
    updateUser,
    getUserById,
  }
})
