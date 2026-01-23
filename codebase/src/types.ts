export type Priority = 'Low' | 'Medium' | 'High'

export interface Task {
  id: string
  title: string
  description?: string
  dueDate?: string // ISO date (YYYY-MM-DD)
  priority: Priority
  completed: boolean
}

export type GoalCategory = 'Spiritual' | 'Fitness' | 'Academics' | 'Career' | 'Personal'
export type GoalHorizon = 'Yearly' | 'Monthly' | 'Daily'

export interface Goal {
  id: string
  text: string
  category: GoalCategory
  horizon: GoalHorizon
  targetDate?: string // ISO date for monthly/daily
  completed: boolean
}

export interface AppData {
  tasks: Task[]
  goals: Goal[]
}
