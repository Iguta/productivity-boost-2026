import { useMemo, useState } from 'react'
import type { Task } from '../types'
import TaskForm from './TaskForm'

type Props = {
  tasks: Task[]
  onChange: (next: Task[]) => void
}

function byPriority(a: Task, b: Task) {
  const weight = { High: 3, Medium: 2, Low: 1 } as const
  if (weight[b.priority] !== weight[a.priority]) return weight[b.priority] - weight[a.priority]
  const aDue = a.dueDate ?? '9999-12-31'
  const bDue = b.dueDate ?? '9999-12-31'
  return aDue.localeCompare(bDue)
}

export default function TaskList({ tasks, onChange }: Props) {
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState<Task | null>(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = q
      ? tasks.filter((t) => t.title.toLowerCase().includes(q) || (t.description ?? '').toLowerCase().includes(q))
      : tasks
    return [...base].sort(byPriority)
  }, [tasks, search])

  function addOrUpdate(partial: Omit<Task, 'id'>, idToUpdate?: string) {
    if (idToUpdate) {
      onChange(tasks.map((t) => (t.id === idToUpdate ? { ...t, ...partial } : t)))
      setEditing(null)
    } else {
      const id = crypto.randomUUID()
      onChange([{ id, ...partial }, ...tasks])
    }
  }

  function remove(id: string) {
    onChange(tasks.filter((t) => t.id !== id))
  }

  return (
    <div>
      <div className="toolbar">
        <input
          aria-label="search"
          className="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <TaskForm onSave={addOrUpdate} />

      <ul className="list" aria-label="tasks-list">
        {filtered.map((t) => (
          <li key={t.id} className={`list-item ${t.completed ? 'done' : ''}`}>
            <div className="item-main">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={(e) => onChange(tasks.map((x) => (x.id === t.id ? { ...x, completed: e.target.checked } : x)))}
                aria-label={`complete-${t.title}`}
              />
              <div className="meta">
                <div className="title-row">
                  <span className={`pill ${t.priority.toLowerCase()}`}>{t.priority}</span>
                  <strong>{t.title}</strong>
                </div>
                {(t.description || t.dueDate) && (
                  <div className="sub">
                    {t.description && <span className="desc">{t.description}</span>}
                    {t.dueDate && <span className="due">Due {t.dueDate}</span>}
                  </div>
                )}
              </div>
            </div>
            <div className="item-actions">
              <button className="ghost" onClick={() => setEditing(t)} aria-label={`edit-${t.title}`}>
                Edit
              </button>
              <button className="danger" onClick={() => remove(t.id)} aria-label={`delete-${t.title}`}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <div className="modal">
          <div className="modal-card">
            <h3>Edit Task</h3>
            <TaskForm initial={editing} onSave={addOrUpdate} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}
    </div>
  )
}
