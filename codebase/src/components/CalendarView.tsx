import type { Task } from '../types'

type Props = { tasks: Task[]; month: number; year: number }

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

export default function CalendarView({ tasks, month, year }: Props) {
  const days = getDaysInMonth(year, month)
  const firstWeekday = new Date(year, month, 1).getDay() // 0..6

  const cells: Array<{ day?: number; items?: Task[] }> = []
  for (let i = 0; i < firstWeekday; i++) cells.push({})
  for (let d = 1; d <= days; d++) {
    const iso = new Date(year, month, d).toISOString().slice(0, 10)
    const items = tasks.filter((t) => t.dueDate === iso)
    cells.push({ day: d, items })
  }
  while (cells.length % 7) cells.push({})

  const monthName = new Date(year, month, 1).toLocaleString(undefined, { month: 'long', year: 'numeric' })

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h3>{monthName}</h3>
      </div>
      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d} className="cell head">
            {d}
          </div>
        ))}
        {cells.map((c, idx) => (
          <div key={idx} className="cell">
            {c.day && <div className="day">{c.day}</div>}
            {c.items && c.items.length > 0 && (
              <ul className="mini">
                {c.items.slice(0, 3).map((t) => (
                  <li key={t.id} className={`dot ${t.priority.toLowerCase()}`}>
                    {t.title}
                  </li>
                ))}
                {c.items.length > 3 && <li className="more">+{c.items.length - 3} more</li>}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
