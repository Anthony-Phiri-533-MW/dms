import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Folder } from '@/types'
import { getItem, setItem } from '@/utils/storage'
import { generateId } from '@/utils/format'

function getDefaultFolders(): Folder[] {
  return [
    {
      id: 'f1',
      name: 'Reports & Proposals',
      parentId: null,
      color: '#0d9488',
      createdAt: '2025-01-10T09:00:00Z',
      createdBy: 'u1',
      documentCount: 3,
    },
    {
      id: 'f2',
      name: 'Finance',
      parentId: null,
      color: '#2563eb',
      createdAt: '2025-02-01T10:00:00Z',
      createdBy: 'u1',
      documentCount: 2,
    },
    {
      id: 'f3',
      name: 'Meetings',
      parentId: null,
      color: '#7c3aed',
      createdAt: '2025-03-15T11:00:00Z',
      createdBy: 'u2',
      documentCount: 2,
    },
    {
      id: 'f4',
      name: 'People & Forms',
      parentId: null,
      color: '#ea580c',
      createdAt: '2025-04-01T14:00:00Z',
      createdBy: 'u2',
      documentCount: 2,
    },
    {
      id: 'f5',
      name: 'Media & Branding',
      parentId: null,
      color: '#db2777',
      createdAt: '2025-05-01T09:00:00Z',
      createdBy: 'u1',
      documentCount: 2,
    },
  ]
}

export const useFoldersStore = defineStore('folders', () => {
  const folders = ref<Folder[]>(getItem<Folder[]>('folders') ?? getDefaultFolders())

  function persist(): void {
    setItem('folders', folders.value)
  }

  const rootFolders = computed(() => folders.value.filter((f) => f.parentId === null))

  function getFolderById(id: string): Folder | undefined {
    return folders.value.find((f) => f.id === id)
  }

  function getChildFolders(parentId: string): Folder[] {
    return folders.value.filter((f) => f.parentId === parentId)
  }

  function getFolderPath(folderId: string): Folder[] {
    const path: Folder[] = []
    let current = folders.value.find((f) => f.id === folderId)
    while (current) {
      path.unshift(current)
      current = current.parentId ? folders.value.find((f) => f.id === current!.parentId) : undefined
    }
    return path
  }

  function addFolder(data: { name: string; parentId: string | null; createdBy: string }): Folder {
    const folder: Folder = {
      id: generateId(),
      name: data.name,
      parentId: data.parentId,
      color: '#64748b',
      createdAt: new Date().toISOString(),
      createdBy: data.createdBy,
      documentCount: 0,
    }
    folders.value.push(folder)
    persist()
    return folder
  }

  function updateFolder(id: string, data: Partial<Pick<Folder, 'name' | 'color'>>): void {
    const folder = folders.value.find((f) => f.id === id)
    if (!folder) return
    if (data.name !== undefined) folder.name = data.name
    if (data.color !== undefined) folder.color = data.color
    persist()
  }

  function deleteFolder(id: string): void {
    folders.value = folders.value.filter((f) => f.id !== id)
    persist()
  }

  function updateDocumentCount(folderId: string, count: number): void {
    const folder = folders.value.find((f) => f.id === folderId)
    if (folder) {
      folder.documentCount = count
      persist()
    }
  }

  return {
    folders,
    rootFolders,
    getFolderById,
    getChildFolders,
    getFolderPath,
    addFolder,
    updateFolder,
    deleteFolder,
    updateDocumentCount,
  }
})
