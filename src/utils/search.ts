import type { Document, DocumentFilters } from '@/types'

export function filterDocuments(documents: Document[], filters: DocumentFilters): Document[] {
  let result = [...documents]

  if (filters.trashed) {
    result = result.filter((d) => d.trashed)
  } else {
    result = result.filter((d) => !d.trashed)
  }

  if (filters.search) {
    const query = filters.search.toLowerCase()
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.tags.some((t) => t.toLowerCase().includes(query)),
    )
  }

  if (filters.folderId !== null) {
    result = result.filter((d) => d.folderId === filters.folderId)
  }

  if (filters.tags.length > 0) {
    result = result.filter((d) => filters.tags.every((t) => d.tags.includes(t)))
  }

  if (filters.type) {
    result = result.filter((d) => d.type === filters.type)
  }

  result.sort((a, b) => {
    let cmp = 0
    switch (filters.sortField) {
      case 'name':
        cmp = a.name.localeCompare(b.name)
        break
      case 'createdAt':
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        break
      case 'updatedAt':
        cmp = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
        break
      case 'size':
        cmp = a.size - b.size
        break
      case 'type':
        cmp = a.type.localeCompare(b.type)
        break
    }
    return filters.sortOrder === 'desc' ? -cmp : cmp
  })

  return result
}

export function getUniqueTypes(documents: Document[]): string[] {
  const types = new Set(documents.map((d) => d.type))
  return Array.from(types).sort()
}

export function getUniqueTags(documents: Document[]): string[] {
  const tags = new Set<string>()
  for (const doc of documents) {
    for (const tag of doc.tags) {
      tags.add(tag)
    }
  }
  return Array.from(tags).sort()
}
