import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Activity, ActivityAction } from '@/types'
import { getItem, setItem } from '@/utils/storage'
import { generateId } from '@/utils/format'

function getDefaultActivity(): Activity[] {
  return [
    {
      id: 'a1',
      action: 'upload',
      documentId: 'd10',
      documentName: 'Workshop Slides.pptx',
      userId: 'u1',
      userName: 'Sarah Chen',
      timestamp: '2026-03-22T14:30:00Z',
      details: 'Updated to final version',
    },
    {
      id: 'a2',
      action: 'upload',
      documentId: 'd12',
      documentName: 'Event Photos.zip',
      userId: 'u3',
      userName: 'Maria Santos',
      timestamp: '2026-04-01T18:00:00Z',
      details: 'Uploaded event photos',
    },
    {
      id: 'a3',
      action: 'edit',
      documentId: 'd5',
      documentName: 'Volunteer Roster.csv',
      userId: 'u2',
      userName: 'James Okafor',
      timestamp: '2026-03-10T17:00:00Z',
      details: 'Updated volunteer list',
    },
    {
      id: 'a4',
      action: 'upload',
      documentId: 'd5',
      documentName: 'Volunteer Roster.csv',
      userId: 'u2',
      userName: 'James Okafor',
      timestamp: '2026-03-10T17:00:00Z',
      details: 'Version 2 uploaded',
    },
    {
      id: 'a5',
      action: 'upload',
      documentId: 'd4',
      documentName: 'Project Proposal.pdf',
      userId: 'u1',
      userName: 'Sarah Chen',
      timestamp: '2026-02-03T08:30:00Z',
      details: 'Revised with budget section',
    },
    {
      id: 'a6',
      action: 'create',
      documentId: 'd4',
      documentName: 'Project Proposal.pdf',
      userId: 'u1',
      userName: 'Sarah Chen',
      timestamp: '2026-02-01T11:00:00Z',
      details: 'Created project proposal',
    },
    {
      id: 'a7',
      action: 'upload',
      documentId: 'd11',
      documentName: 'Partnership Agreement.pdf',
      userId: 'u1',
      userName: 'Sarah Chen',
      timestamp: '2026-01-08T10:00:00Z',
      details: 'Uploaded signed agreement',
    },
    {
      id: 'a8',
      action: 'upload',
      documentId: 'd3',
      documentName: 'Meeting Notes - January.docx',
      userId: 'u3',
      userName: 'Maria Santos',
      timestamp: '2026-01-12T16:45:00Z',
      details: 'Meeting minutes uploaded',
    },
    {
      id: 'a9',
      action: 'trash',
      documentId: 'd9',
      documentName: 'Old Newsletter Template.docx',
      userId: 'u2',
      userName: 'James Okafor',
      timestamp: '2025-12-01T09:00:00Z',
      details: 'Moved to trash',
    },
    {
      id: 'a10',
      action: 'upload',
      documentId: 'd1',
      documentName: 'Annual Report 2025.pdf',
      userId: 'u1',
      userName: 'Sarah Chen',
      timestamp: '2025-12-15T10:30:00Z',
      details: 'Final version uploaded',
    },
  ]
}

export const useActivityStore = defineStore('activity', () => {
  const activities = ref<Activity[]>(getItem<Activity[]>('activity') ?? getDefaultActivity())

  function persist(): void {
    setItem('activity', activities.value)
  }

  const recentActivities = computed(() => activities.value.slice(0, 20))

  function log(
    action: ActivityAction,
    documentId: string | null,
    documentName: string,
    userId: string,
    details: string,
  ): void {
    const activity: Activity = {
      id: generateId(),
      action,
      documentId,
      documentName,
      userId,
      userName: '',
      timestamp: new Date().toISOString(),
      details,
    }
    activities.value.unshift(activity)
    if (activities.value.length > 500) {
      activities.value = activities.value.slice(0, 500)
    }
    persist()
  }

  function getActivitiesByUser(userId: string): Activity[] {
    return activities.value.filter((a) => a.userId === userId)
  }

  return {
    activities,
    recentActivities,
    log,
    getActivitiesByUser,
  }
})
