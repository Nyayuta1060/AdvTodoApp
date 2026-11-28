export const priorities = ['低', '普通', '高'] as const
export type Priority = (typeof priorities)[number]

export type TaskFields = {
  title: string
  dueDate: string
  priority: Priority
}

export type Todo = TaskFields & { id: string; done: boolean }

export const emptyTask: TaskFields = { title: '', dueDate: '', priority: '普通' }

export function isPriority(value: unknown): value is Priority {
  return value === '低' || value === '普通' || value === '高'
}

function readTodo(item: unknown): Todo[] {
  if (!item || typeof item !== 'object') return []
  const { id, title, done, dueDate, priority } = item as Partial<Todo>
  if (typeof id !== 'string' || typeof title !== 'string' || typeof done !== 'boolean') return []

  return [{
    id,
    title,
    done,
    dueDate: typeof dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dueDate) ? dueDate : '',
    priority: isPriority(priority) ? priority : '普通',
  }]
}

export function load(storageKey: string): { todos: Todo[]; premium: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    return {
      todos: Array.isArray(saved.todos) ? saved.todos.flatMap(readTodo) : [],
      premium: saved.premium === true,
    }
  } catch {
    return { todos: [], premium: false }
  }
}

export const sortOptions = ['追加が新しい順', '期限が近い順', '優先度が高い順'] as const
export type Sort = (typeof sortOptions)[number]

export function compareTodos(a: Todo, b: Todo, sort: Sort): number {
  if (sort === '優先度が高い順') return priorities.indexOf(b.priority) - priorities.indexOf(a.priority)
  if (sort !== '期限が近い順' || a.dueDate === b.dueDate) return 0
  if (!a.dueDate) return 1
  if (!b.dueDate) return -1
  return a.dueDate.localeCompare(b.dueDate)
}

export function localToday() {
  const now = new Date()
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}
