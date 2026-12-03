import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Document, DocumentFilters, SortField, SortOrder } from '@/types'
import { getItem, setItem } from '@/utils/storage'
import { generateId, getFileExtension } from '@/utils/format'
import { filterDocuments, getUniqueTags, getUniqueTypes } from '@/utils/search'
import { useActivityStore } from './activity'

function getDefaultDocuments(): Document[] {
  return [
    {
      id: 'd1',
      name: 'Annual Report 2025.pdf',
      type: 'pdf',
      size: 2457600,
      folderId: 'f1',
      tags: ['reports', 'annual'],
      createdBy: 'u1',
      createdAt: '2025-12-15T10:30:00Z',
      updatedAt: '2025-12-15T10:30:00Z',
      description: 'Full annual report for the fiscal year 2025',
      versions: [
        {
          id: 'v1',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2025-12-10T09:00:00Z',
          size: 2200000,
          note: 'Initial draft',
        },
        {
          id: 'v2',
          version: 2,
          uploadedBy: 'u1',
          uploadedAt: '2025-12-15T10:30:00Z',
          size: 2457600,
          note: 'Final version with corrections',
        },
      ],
      starred: true,
      trashed: false,
    },
    {
      id: 'd2',
      name: 'Budget Template.xlsx',
      type: 'xlsx',
      size: 153600,
      folderId: 'f2',
      tags: ['finance', 'template'],
      createdBy: 'u2',
      createdAt: '2025-11-20T14:00:00Z',
      updatedAt: '2026-01-05T09:15:00Z',
      description: 'Standard budget template for quarterly planning',
      versions: [
        {
          id: 'v3',
          version: 1,
          uploadedBy: 'u2',
          uploadedAt: '2025-11-20T14:00:00Z',
          size: 153600,
          note: 'Created',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd3',
      name: 'Meeting Notes - January.docx',
      type: 'docx',
      size: 51200,
      folderId: 'f3',
      tags: ['meetings', 'minutes'],
      createdBy: 'u3',
      createdAt: '2026-01-12T16:45:00Z',
      updatedAt: '2026-01-12T16:45:00Z',
      description: 'Board meeting notes from January 12th',
      versions: [
        {
          id: 'v4',
          version: 1,
          uploadedBy: 'u3',
          uploadedAt: '2026-01-12T16:45:00Z',
          size: 51200,
          note: 'Meeting minutes',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd4',
      name: 'Project Proposal.pdf',
      type: 'pdf',
      size: 1048576,
      folderId: 'f1',
      tags: ['proposals', 'projects'],
      createdBy: 'u1',
      createdAt: '2026-02-01T11:00:00Z',
      updatedAt: '2026-02-03T08:30:00Z',
      description: 'New community outreach project proposal for Q2',
      versions: [
        {
          id: 'v5',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2026-02-01T11:00:00Z',
          size: 980000,
          note: 'First draft',
        },
        {
          id: 'v6',
          version: 2,
          uploadedBy: 'u1',
          uploadedAt: '2026-02-03T08:30:00Z',
          size: 1048576,
          note: 'Revised with budget section',
        },
      ],
      starred: true,
      trashed: false,
    },
    {
      id: 'd5',
      name: 'Volunteer Roster.csv',
      type: 'csv',
      size: 28672,
      folderId: 'f4',
      tags: ['people', 'volunteers'],
      createdBy: 'u2',
      createdAt: '2026-01-20T13:20:00Z',
      updatedAt: '2026-03-10T17:00:00Z',
      description: 'Current volunteer contact list and assignments',
      versions: [
        {
          id: 'v7',
          version: 1,
          uploadedBy: 'u2',
          uploadedAt: '2026-01-20T13:20:00Z',
          size: 20480,
          note: 'Initial list',
        },
        {
          id: 'v8',
          version: 2,
          uploadedBy: 'u2',
          uploadedAt: '2026-03-10T17:00:00Z',
          size: 28672,
          note: 'Updated with new volunteers',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd6',
      name: 'Logo Final.png',
      type: 'png',
      size: 524288,
      folderId: 'f5',
      tags: ['branding', 'design'],
      createdBy: 'u1',
      createdAt: '2025-09-05T10:00:00Z',
      updatedAt: '2025-09-05T10:00:00Z',
      description: 'Final approved logo in high resolution',
      versions: [
        {
          id: 'v9',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2025-09-05T10:00:00Z',
          size: 524288,
          note: 'Final approved version',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd7',
      name: 'Membership Form.pdf',
      type: 'pdf',
      size: 204800,
      folderId: 'f4',
      tags: ['forms', 'membership'],
      createdBy: 'u3',
      createdAt: '2025-08-18T09:30:00Z',
      updatedAt: '2025-08-18T09:30:00Z',
      description: 'Standard membership application form',
      versions: [
        {
          id: 'v10',
          version: 1,
          uploadedBy: 'u3',
          uploadedAt: '2025-08-18T09:30:00Z',
          size: 204800,
          note: 'Approved form',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd8',
      name: 'Strategic Plan 2025-2027.pdf',
      type: 'pdf',
      size: 3145728,
      folderId: 'f1',
      tags: ['strategy', 'planning', 'annual'],
      createdBy: 'u1',
      createdAt: '2025-06-30T15:00:00Z',
      updatedAt: '2025-07-15T12:00:00Z',
      description: 'Three-year strategic plan approved by the board',
      versions: [
        {
          id: 'v11',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2025-06-30T15:00:00Z',
          size: 2800000,
          note: 'Board draft',
        },
        {
          id: 'v12',
          version: 2,
          uploadedBy: 'u1',
          uploadedAt: '2025-07-15T12:00:00Z',
          size: 3145728,
          note: 'Final approved version',
        },
      ],
      starred: true,
      trashed: false,
    },
    {
      id: 'd9',
      name: 'Old Newsletter Template.docx',
      type: 'docx',
      size: 40960,
      folderId: null,
      tags: ['templates'],
      createdBy: 'u2',
      createdAt: '2025-03-01T11:00:00Z',
      updatedAt: '2025-03-01T11:00:00Z',
      description: 'Deprecated newsletter template',
      versions: [],
      starred: false,
      trashed: true,
    },
    {
      id: 'd10',
      name: 'Workshop Slides.pptx',
      type: 'pptx',
      size: 5242880,
      folderId: 'f3',
      tags: ['presentations', 'workshops'],
      createdBy: 'u1',
      createdAt: '2026-03-20T08:00:00Z',
      updatedAt: '2026-03-22T14:30:00Z',
      description: 'Presentation for the leadership workshop',
      versions: [
        {
          id: 'v13',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2026-03-20T08:00:00Z',
          size: 4800000,
          note: 'Draft slides',
        },
        {
          id: 'v14',
          version: 2,
          uploadedBy: 'u1',
          uploadedAt: '2026-03-22T14:30:00Z',
          size: 5242880,
          note: 'Final with speaker notes',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd11',
      name: 'Partnership Agreement.pdf',
      type: 'pdf',
      size: 819200,
      folderId: 'f2',
      tags: ['legal', 'partnerships'],
      createdBy: 'u1',
      createdAt: '2026-01-08T10:00:00Z',
      updatedAt: '2026-01-08T10:00:00Z',
      description: 'Signed partnership agreement with TechBridge Foundation',
      versions: [
        {
          id: 'v15',
          version: 1,
          uploadedBy: 'u1',
          uploadedAt: '2026-01-08T10:00:00Z',
          size: 819200,
          note: 'Signed copy',
        },
      ],
      starred: false,
      trashed: false,
    },
    {
      id: 'd12',
      name: 'Event Photos.zip',
      type: 'zip',
      size: 15728640,
      folderId: 'f5',
      tags: ['events', 'photos'],
      createdBy: 'u3',
      createdAt: '2026-04-01T18:00:00Z',
      updatedAt: '2026-04-01T18:00:00Z',
      description: 'Photos from the spring fundraising event',
      versions: [
        {
          id: 'v16',
          version: 1,
          uploadedBy: 'u3',
          uploadedAt: '2026-04-01T18:00:00Z',
          size: 15728640,
          note: 'All event photos',
        },
      ],
      starred: false,
      trashed: false,
    },
  ]
}

export const useDocumentsStore = defineStore('documents', () => {
  const documents = ref<Document[]>(getItem<Document[]>('documents') ?? getDefaultDocuments())
  const filters = ref<DocumentFilters>({
    search: '',
    folderId: null,
    tags: [],
    type: null,
    sortField: 'updatedAt',
    sortOrder: 'desc',
    trashed: false,
  })

  function persist(): void {
    setItem('documents', documents.value)
  }

  const filteredDocuments = computed(() => filterDocuments(documents.value, filters.value))

  const allTags = computed(() => getUniqueTags(documents.value))

  const allTypes = computed(() => getUniqueTypes(documents.value))

  const totalCount = computed(() => documents.value.filter((d) => !d.trashed).length)

  const trashedCount = computed(() => documents.value.filter((d) => d.trashed).length)

  const totalSize = computed(() =>
    documents.value.filter((d) => !d.trashed).reduce((sum, d) => sum + d.size, 0),
  )

  const starredCount = computed(() => documents.value.filter((d) => d.starred && !d.trashed).length)

  function getDocumentById(id: string): Document | undefined {
    return documents.value.find((d) => d.id === id)
  }

  function addDocument(data: {
    name: string
    size: number
    folderId: string | null
    tags: string[]
    description: string
    createdBy: string
  }): Document {
    const activityStore = useActivityStore()
    const ext = getFileExtension(data.name)
    const doc: Document = {
      id: generateId(),
      name: data.name,
      type: ext,
      size: data.size,
      folderId: data.folderId,
      tags: data.tags,
      createdBy: data.createdBy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: data.description,
      versions: [
        {
          id: generateId(),
          version: 1,
          uploadedBy: data.createdBy,
          uploadedAt: new Date().toISOString(),
          size: data.size,
          note: 'Initial upload',
        },
      ],
      starred: false,
      trashed: false,
    }
    documents.value.unshift(doc)
    persist()
    activityStore.log('upload', doc.id, doc.name, data.createdBy, `Uploaded ${doc.name}`)
    return doc
  }

  function updateDocument(
    id: string,
    data: Partial<Pick<Document, 'name' | 'description' | 'tags' | 'folderId'>>,
  ): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    if (data.name !== undefined) doc.name = data.name
    if (data.description !== undefined) doc.description = data.description
    if (data.tags !== undefined) doc.tags = data.tags
    if (data.folderId !== undefined) doc.folderId = data.folderId
    doc.updatedAt = new Date().toISOString()
    persist()
  }

  function deleteDocument(id: string): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    const activityStore = useActivityStore()
    activityStore.log('delete', doc.id, doc.name, doc.createdBy, `Deleted ${doc.name}`)
    documents.value = documents.value.filter((d) => d.id !== id)
    persist()
  }

  function trashDocument(id: string): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    const activityStore = useActivityStore()
    doc.trashed = true
    doc.updatedAt = new Date().toISOString()
    persist()
    activityStore.log('trash', doc.id, doc.name, doc.createdBy, `Moved ${doc.name} to trash`)
  }

  function restoreDocument(id: string): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    const activityStore = useActivityStore()
    doc.trashed = false
    doc.updatedAt = new Date().toISOString()
    persist()
    activityStore.log('restore', doc.id, doc.name, doc.createdBy, `Restored ${doc.name} from trash`)
  }

  function toggleStar(id: string): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    doc.starred = !doc.starred
    persist()
  }

  function addVersion(id: string, data: { size: number; uploadedBy: string; note: string }): void {
    const doc = documents.value.find((d) => d.id === id)
    if (!doc) return
    const maxVersion = doc.versions.length > 0 ? Math.max(...doc.versions.map((v) => v.version)) : 0
    doc.versions.push({
      id: generateId(),
      version: maxVersion + 1,
      uploadedBy: data.uploadedBy,
      uploadedAt: new Date().toISOString(),
      size: data.size,
      note: data.note,
    })
    doc.size = data.size
    doc.updatedAt = new Date().toISOString()
    persist()
  }

  function setSort(field: SortField, order?: SortOrder): void {
    if (filters.value.sortField === field && !order) {
      filters.value.sortOrder = filters.value.sortOrder === 'asc' ? 'desc' : 'asc'
    } else {
      filters.value.sortField = field
      filters.value.sortOrder = order ?? 'asc'
    }
  }

  function moveToFolder(docIds: string[], folderId: string | null): void {
    for (const id of docIds) {
      const doc = documents.value.find((d) => d.id === id)
      if (doc) {
        doc.folderId = folderId
        doc.updatedAt = new Date().toISOString()
      }
    }
    persist()
  }

  return {
    documents,
    filters,
    filteredDocuments,
    allTags,
    allTypes,
    totalCount,
    trashedCount,
    totalSize,
    starredCount,
    getDocumentById,
    addDocument,
    updateDocument,
    deleteDocument,
    trashDocument,
    restoreDocument,
    toggleStar,
    addVersion,
    setSort,
    moveToFolder,
  }
})
