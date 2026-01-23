import { useEffect, useMemo, useState } from 'react'
import './App.css'
import type { AppData, Goal, Task } from './types'
import { loadData, saveData } from './storage'
import TaskList from './components/TaskList'
import GoalList from './components/GoalList'
import CalendarView from './components/CalendarView'
import Analytics from './components/Analytics'

type Tab = 'Tasks' | 'Goals' | 'Calendar' | 'Analytics'

export default function App() {
  const [data, setData] = useState<AppData>({ tasks: [], goals: [] })
  const [tab, setTab] = useState<Tab>('Tasks')
  const today = useMemo(() => new Date(), [])

  useEffect(() => {
    setData(loadData())
  }, [])

  useEffect(() => {
    saveData(data)
  }, [data])

  function setTasks(tasks: Task[]) {
    setData((d) => ({ ...d, tasks }))
  }
  function setGoals(goals: Goal[]) {
    setData((d) => ({ ...d, goals }))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Productivity Boost</h1>
        <nav className="tabs" role="tablist" aria-label="primary">
          {(['Tasks', 'Goals', 'Calendar', 'Analytics'] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {tab === 'Tasks' && (
          <section>
            <h2>Tasks</h2>
            <TaskList tasks={data.tasks} onChange={setTasks} />
          </section>
        )}
        {tab === 'Goals' && (
          <section>
            <h2>Goals</h2>
            <GoalList goals={data.goals} onChange={setGoals} />
          </section>
        )}
        {tab === 'Calendar' && (
          <section>
            <h2>Calendar</h2>
            <CalendarView tasks={data.tasks} month={today.getMonth()} year={today.getFullYear()} />
          </section>
        )}
        {tab === 'Analytics' && (
          <section>
            <h2>Progress</h2>
            <Analytics tasks={data.tasks} goals={data.goals} />
          </section>
        )}
      </main>

      <footer className="footer">No auth. Local device only.</footer>
    </div>
  )
}
