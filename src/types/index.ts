export type UserRole = 'admin' | 'editor' | 'viewer'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar: string
  createdAt: string
}

export interface DocumentVersion {
  id: string
  version: number
  uploadedBy: string
  uploadedAt: string
  size: number
  note: string
}

export interface Document {
  id: string
  name: string
  type: string
  size: number
  folderId: string | null
  tags: string[]
  createdBy: string
  createdAt: string
  updatedAt: string
  description: string
  versions: DocumentVersion[]
  starred: boolean
  trashed: boolean
}

export interface Folder {
  id: string
  name: string
  parentId: string | null
  color: string
  createdAt: string
  createdBy: string
  documentCount: number
}

export type ActivityAction =
  'create' | 'upload' | 'edit' | 'delete' | 'move' | 'download' | 'restore' | 'trash'

export interface Activity {
  id: string
  action: ActivityAction
  documentId: string | null
  documentName: string
  userId: string
  userName: string
  timestamp: string
  details: string
}

export interface OrganizationSettings {
  name: string
  logo: string
  storageLimit: number
  createdAt: string
}

export type ViewMode = 'grid' | 'list'
export type SortField = 'name' | 'createdAt' | 'updatedAt' | 'size' | 'type'
export type SortOrder = 'asc' | 'desc'

export interface DocumentFilters {
  search: string
  folderId: string | null
  tags: string[]
  type: string | null
  sortField: SortField
  sortOrder: SortOrder
  trashed: boolean
}

export const FILE_TYPE_ICONS: Record<string, string> = {
  pdf: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  docx: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  xls: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h3 M14 13h2 M8 17h3 M14 17h2 M8 9h3',
  xlsx: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h3 M14 13h2 M8 17h3 M14 17h2 M8 9h3',
  ppt: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 15h8',
  pptx: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 15h8',
  jpg: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M14 14l-3.5-3.5 M8 14l2.5-2.5 M16 17l-4-4-6 6',
  jpeg: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M14 14l-3.5-3.5 M8 14l2.5-2.5 M16 17l-4-4-6 6',
  png: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M14 14l-3.5-3.5 M8 14l2.5-2.5 M16 17l-4-4-6 6',
  svg: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
  txt: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  csv: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h3 M14 13h2 M8 17h3 M14 17h2 M8 9h3',
  zip: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M12 11v2 M12 15v2 M14 13h-4',
  default: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
}

export const TAG_COLORS = [
  '#0d9488',
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#16a34a',
  '#9333ea',
  '#0891b2',
  '#ca8a04',
  '#dc2626',
]
