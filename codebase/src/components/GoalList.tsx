import { useMemo, useState } from 'react'
import type { Goal, GoalCategory, GoalHorizon } from '../types'
import GoalForm from './GoalForm'

type Props = {
  goals: Goal[]
  onChange: (next: Goal[]) => void
}

export default function GoalList({ goals, onChange }: Props) {
  const [editing, setEditing] = useState<Goal | null>(null)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState<GoalCategory | 'All'>('All')
  const [horizon, setHorizon] = useState<GoalHorizon | 'All'>('All')

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return goals
      .filter((g) => (query ? g.text.toLowerCase().includes(query) : true))
      .filter((g) => (category === 'All' ? true : g.category === category))
      .filter((g) => (horizon === 'All' ? true : g.horizon === horizon))
  }, [goals, q, category, horizon])

  function addOrUpdate(partial: Omit<Goal, 'id'>, id?: string) {
    if (id) {
      onChange(goals.map((g) => (g.id === id ? { ...g, ...partial } : g)))
      setEditing(null)
    } else {
      onChange([{ id: crypto.randomUUID(), ...partial }, ...goals])
    }
  }

  function remove(id: string) {
    onChange(goals.filter((g) => g.id !== id))
  }

  return (
    <div>
      <div className="toolbar">
        <input aria-label="goal-search" className="search" placeholder="Search goals..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="goal-filter-category" value={category} onChange={(e) => setCategory(e.target.value as any)}>
          {(['All', 'Spiritual', 'Fitness', 'Academics', 'Career', 'Personal'] as const).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select aria-label="goal-filter-horizon" value={horizon} onChange={(e) => setHorizon(e.target.value as any)}>
          {(['All', 'Yearly', 'Monthly', 'Daily'] as const).map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>

      <GoalForm onSave={addOrUpdate} />

      <ul className="list" aria-label="goals-list">
        {filtered.map((g) => (
          <li key={g.id} className={`list-item ${g.completed ? 'done' : ''}`}>
            <div className="item-main">
              <input
                type="checkbox"
                checked={g.completed}
                onChange={(e) => onChange(goals.map((x) => (x.id === g.id ? { ...x, completed: e.target.checked } : x)))}
                aria-label={`complete-goal-${g.text}`}
              />
              <div className="meta">
                <div className="title-row">
                  <span className="pill info">{g.category}</span>
                  <span className="pill warning">{g.horizon}</span>
                  <strong>{g.text}</strong>
                </div>
                {g.targetDate && <div className="sub">Target {g.targetDate}</div>}
              </div>
            </div>
            <div className="item-actions">
              <button className="ghost" onClick={() => setEditing(g)} aria-label={`edit-goal-${g.text}`}>
                Edit
              </button>
              <button className="danger" onClick={() => remove(g.id)} aria-label={`delete-goal-${g.text}`}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <div className="modal">
          <div className="modal-card">
            <h3>Edit Goal</h3>
            <GoalForm initial={editing} onSave={addOrUpdate} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}
    </div>
  )
}
