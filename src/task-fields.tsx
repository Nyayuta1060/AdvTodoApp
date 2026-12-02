import { useId } from 'react'
import { deadlineOptions, isPriority, priorities, sortOptions } from './todos'
import type { TaskFields, TaskView } from './todos'

type TaskOptionsProps = {
  task: TaskFields
  categories: string[]
  onChange: (changes: Partial<TaskFields>) => void
  expanded?: boolean
}

export function TaskOptions({ task, categories, onChange, expanded }: TaskOptionsProps) {
  const categoryInput = useId()

  return (
    <div>
      <div className="task-options">
        <label>期限
          <input type="date" value={task.dueDate} onChange={event => onChange({ dueDate: event.target.value })} max="9999-12-31" />
        </label>
        <label>優先度
          <select value={task.priority} onChange={event => {
            const value = event.target.value
            if (isPriority(value)) onChange({ priority: value })
          }}>
            {priorities.map(priority => <option key={priority}>{priority}</option>)}
          </select>
        </label>
      </div>
      <details className="task-extra" open={expanded}>
        <summary>カテゴリ・メモ</summary>
        <div className="task-extra-fields">
          <label>カテゴリ
            <input list={categoryInput} value={task.category} placeholder="例：勉強" maxLength={32} onChange={event => onChange({ category: event.target.value })} />
          </label>
          <datalist id={categoryInput}>
            {categories.map(category => <option key={category} value={category} />)}
          </datalist>
          <label>メモ
            <textarea value={task.notes} rows={3} maxLength={1000} onChange={event => onChange({ notes: event.target.value })} />
          </label>
        </div>
      </details>
    </div>
  )
}

export function TaskTools({ view, categories, onChange }: { view: TaskView; categories: string[]; onChange: (changes: Partial<TaskView>) => void }) {
  return (
    <div className="task-tools">
      <div className="search-tools">
        <input type="search" aria-label="タスクを検索" placeholder="タスク名・カテゴリ・メモで検索" value={view.query} onChange={event => onChange({ query: event.target.value })} />
        <label>並べ替え
          <select value={view.sort} onChange={event => {
            const sort = sortOptions.find(option => option === event.target.value)
            if (sort) onChange({ sort })
          }}>
            {sortOptions.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <div className="filter-tools">
        <label>カテゴリ
          <select value={view.category} onChange={event => onChange({ category: event.target.value })}>
            <option value="">すべて</option>
            {view.category && !categories.includes(view.category) && <option>{view.category}</option>}
            {categories.map(category => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label>期限
          <select value={view.deadline} onChange={event => {
            const deadline = deadlineOptions.find(option => option === event.target.value)
            if (deadline) onChange({ deadline })
          }}>
            {deadlineOptions.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
    </div>
  )
}
