import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

function setup() {
  // isolate localStorage per test
  localStorage.clear()
  return render(<App />)
}

describe('Productivity Boost - Tasks', () => {
  beforeEach(() => localStorage.clear())

  it('adds and deletes a task', async () => {
    setup()
    const user = userEvent.setup()

    await user.type(screen.getByLabelText('task-title'), 'Write unit tests')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    const list = screen.getByLabelText('tasks-list')
    expect(await within(list).findByText('Write unit tests')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /delete-write unit tests/i }))
    expect(within(list).queryByText('Write unit tests')).not.toBeInTheDocument()
  })

  it('filters tasks by search', async () => {
    setup()
    const user = userEvent.setup()

    // Add two tasks
    await user.type(screen.getByLabelText('task-title'), 'Plan week')
    await user.click(screen.getByRole('button', { name: /add task/i }))
    await user.type(screen.getByLabelText('task-title'), 'Exercise')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    const list = screen.getByLabelText('tasks-list')
    expect((await within(list).findAllByRole('listitem')).length).toBeGreaterThanOrEqual(2)

    await user.type(screen.getByLabelText('search'), 'exer')
    const items = within(list).getAllByRole('listitem')
    expect(items.length).toBe(1)
    expect(within(items[0]).getByText('Exercise')).toBeInTheDocument()
  })
})

describe('Productivity Boost - Goals', () => {
  beforeEach(() => localStorage.clear())

  it('adds a goal and filters by category/horizon', async () => {
    setup()
    const user = userEvent.setup()

    // switch to Goals tab
    await user.click(screen.getByRole('tab', { name: 'Goals' }))

    await user.type(screen.getByLabelText('goal-text'), 'Read 20 pages')
    await user.selectOptions(screen.getByLabelText('goal-category'), 'Academics')
    await user.selectOptions(screen.getByLabelText('goal-horizon'), 'Daily')
    await user.click(screen.getByRole('button', { name: /add goal/i }))

    const list = screen.getByLabelText('goals-list')
    expect(await within(list).findByText('Read 20 pages')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('goal-filter-category'), 'Academics')
    await user.selectOptions(screen.getByLabelText('goal-filter-horizon'), 'Daily')
    // still visible
    expect(within(list).getByText('Read 20 pages')).toBeInTheDocument()
  })
})

describe('Productivity Boost - Analytics', () => {
  beforeEach(() => localStorage.clear())

  it('computes progress for today', async () => {
    setup()
    const user = userEvent.setup()

    const todayIso = new Date().toISOString().slice(0, 10)
    await user.type(screen.getByLabelText('task-title'), 'Today task')
    // set due date
    await user.type(screen.getByLabelText('task-due'), todayIso)
    await user.click(screen.getByRole('button', { name: /add task/i }))

    // mark as complete
    const list = screen.getByLabelText('tasks-list')
    const firstItem = (await within(list).findAllByRole('listitem'))[0]
    await user.click(within(firstItem).getByRole('checkbox'))

    // Go to analytics
    await user.click(screen.getByRole('tab', { name: 'Analytics' }))

    // Expect Today progress to be 100%
    expect(screen.getByRole('heading', { name: 'Today' })).toBeInTheDocument()
    expect(screen.getAllByText('100%').length).toBeGreaterThanOrEqual(1)
  })
})
