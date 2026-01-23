import { useState } from 'react'
import type { Priority, Task } from '../types'

type Props = {
  onSave: (task: Omit<Task, 'id'>, idToUpdate?: string) => void
  onCancel?: () => void
  initial?: Task
}

const priorities: Priority[] = ['Low', 'Medium', 'High']

export default function TaskForm({ onSave, onCancel, initial }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? '')
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? 'Medium')
  const [completed, setCompleted] = useState<boolean>(initial?.completed ?? false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    onSave({ title: trimmedTitle, description, dueDate, priority, completed }, initial?.id)
    if (!initial) {
      // clear after adding new task
      setTitle('')
      setDescription('')
      setDueDate('')
      setPriority('Medium')
      setCompleted(false)
    }
  }

  return (
    <form onSubmit={submit} className="card form-grid" aria-label="task-form">
      <div className="field">
        <label>Title</label>
        <input
          aria-label="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Draft quarterly plan"
          required
        />
      </div>
      <div className="field">
        <label>Description</label>
        <textarea
          aria-label="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details"
        />
      </div>
      <div className="field">
        <label>Due Date</label>
        <input aria-label="task-due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </div>
      <div className="field">
        <label>Priority</label>
        <select aria-label="task-priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          {priorities.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <div className="field checkbox">
        <label>
          <input aria-label="task-completed" type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} />
          Completed
        </label>
      </div>
      <div className="actions">
        <button type="submit" className="primary">
          {initial ? 'Update' : 'Add Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="ghost">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
