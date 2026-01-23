import type { Goal, Task } from '../types'

function percent(done: number, total: number) {
  if (total <= 0) return 0
  return Math.round((done / total) * 100)
}

function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className="progress">
      <div className="progress-header">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="bar">
        <div className="fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

type Props = { tasks: Task[]; goals: Goal[] }

export default function Analytics({ tasks, goals }: Props) {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = now.getMonth()
  const todayIso = new Date(yyyy, mm, now.getDate()).toISOString().slice(0, 10)

  const doneAll = tasks.filter((t) => t.completed).length
  const all = tasks.length

  const doneToday = tasks.filter((t) => t.completed && t.dueDate === todayIso).length
  const todayTotal = tasks.filter((t) => t.dueDate === todayIso).length

  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - now.getDay())
  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  function inRange(date?: string) {
    if (!date) return false
    const d = new Date(date)
    return d >= startOfWeek && d <= endOfWeek
  }
  const weekDone = tasks.filter((t) => t.completed && inRange(t.dueDate)).length
  const weekTotal = tasks.filter((t) => inRange(t.dueDate)).length

  const monthDone = tasks.filter(
    (t) =>
      t.completed &&
      t.dueDate?.startsWith(`${yyyy}-${String(mm + 1).padStart(2, '0')}`)
  ).length
  const monthTotal = tasks.filter((t) =>
    t.dueDate?.startsWith(`${yyyy}-${String(mm + 1).padStart(2, '0')}`)
  ).length

  const yearDone = tasks.filter((t) => t.completed && t.dueDate?.startsWith(`${yyyy}-`)).length
  const yearTotal = tasks.filter((t) => t.dueDate?.startsWith(`${yyyy}-`)).length

  const goalsDone = goals.filter((g) => g.completed).length

  return (
    <div className="analytics">
      <div className="cards">
        <div className="stat-card">
          <h4>All Tasks</h4>
          <Progress label="Overall" value={percent(doneAll, all)} />
        </div>
        <div className="stat-card">
          <h4>Today</h4>
          <Progress label="Today" value={percent(doneToday, todayTotal)} />
        </div>
        <div className="stat-card">
          <h4>This Week</h4>
          <Progress label="Week" value={percent(weekDone, weekTotal)} />
        </div>
        <div className="stat-card">
          <h4>This Month</h4>
          <Progress label="Month" value={percent(monthDone, monthTotal)} />
        </div>
        <div className="stat-card">
          <h4>This Year</h4>
          <Progress label="Year" value={percent(yearDone, yearTotal)} />
        </div>
        <div className="stat-card">
          <h4>Goals</h4>
          <Progress label="Completed" value={percent(goalsDone, goals.length)} />
        </div>
      </div>
    </div>
  )
}
