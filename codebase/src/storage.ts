import type { AppData } from './types'

const KEY = 'productivity-boost-2026:data'

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { tasks: [], goals: [] }
    const parsed = JSON.parse(raw) as AppData
    return {
      tasks: parsed.tasks ?? [],
      goals: parsed.goals ?? [],
    }
  } catch {
    return { tasks: [], goals: [] }
  }
}

export function saveData(data: AppData) {
  localStorage.setItem(KEY, JSON.stringify(data))
}
