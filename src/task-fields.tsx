import { isPriority, priorities } from './todos'
import type { TaskFields } from './todos'

export function TaskOptions({ task, onChange }: { task: TaskFields; onChange: (changes: Partial<TaskFields>) => void }) {
  return (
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
  )
}
