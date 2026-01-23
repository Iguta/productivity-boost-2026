import { useState } from 'react'
import type { Goal, GoalCategory, GoalHorizon } from '../types'

const categories: GoalCategory[] = ['Spiritual', 'Fitness', 'Academics', 'Career', 'Personal']
const horizons: GoalHorizon[] = ['Yearly', 'Monthly', 'Daily']

type Props = {
  onSave: (goal: Omit<Goal, 'id'>, idToUpdate?: string) => void
  onCancel?: () => void
  initial?: Goal
}

export default function GoalForm({ onSave, onCancel, initial }: Props) {
  const [text, setText] = useState(initial?.text ?? '')
  const [category, setCategory] = useState<GoalCategory>(initial?.category ?? 'Personal')
  const [horizon, setHorizon] = useState<GoalHorizon>(initial?.horizon ?? 'Monthly')
  const [targetDate, setTargetDate] = useState(initial?.targetDate ?? '')
  const [completed, setCompleted] = useState<boolean>(initial?.completed ?? false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    onSave({ text: text.trim(), category, horizon, targetDate, completed }, initial?.id)
  }

  return (
    <form onSubmit={submit} className="card form-grid" aria-label="goal-form">
      <div className="field">
        <label>Goal</label>
        <input aria-label="goal-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Read 20 pages daily" />
      </div>
      <div className="field">
        <label>Category</label>
        <select aria-label="goal-category" value={category} onChange={(e) => setCategory(e.target.value as GoalCategory)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Horizon</label>
        <select aria-label="goal-horizon" value={horizon} onChange={(e) => setHorizon(e.target.value as GoalHorizon)}>
          {horizons.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Target Date</label>
        <input aria-label="goal-date" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
      </div>
      <div className="field checkbox">
        <label>
          <input aria-label="goal-completed" type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} /> Completed
        </label>
      </div>
      <div className="actions">
        <button type="submit" className="primary">{initial ? 'Update' : 'Add Goal'}</button>
        {onCancel && (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
