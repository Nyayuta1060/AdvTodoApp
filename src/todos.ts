export const priorities = ['低', '普通', '高'] as const
export type Priority = (typeof priorities)[number]

export type TaskFields = {
  title: string
  dueDate: string
  priority: Priority
  category: string
  notes: string
}

export type Todo = TaskFields & { id: string; done: boolean }

export const emptyTask: TaskFields = { title: '', dueDate: '', priority: '普通', category: '', notes: '' }

export function isPriority(value: unknown): value is Priority {
  return value === '低' || value === '普通' || value === '高'
}

function readTodo(item: unknown): Todo[] {
  if (!item || typeof item !== 'object') return []
  const { id, title, done, dueDate, priority, category, notes } = item as Partial<Todo>
  if (typeof id !== 'string' || typeof title !== 'string' || typeof done !== 'boolean') return []

  return [{
    id,
    title,
    done,
    dueDate: typeof dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dueDate) ? dueDate : '',
    priority: isPriority(priority) ? priority : '普通',
    category: typeof category === 'string' ? category.trim() : '',
    notes: typeof notes === 'string' ? notes : '',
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
export const deadlineOptions = ['指定なし', '今日が期限', '期限切れ', '7日以内', '期限なし'] as const
export type Deadline = (typeof deadlineOptions)[number]

export type TaskView = { query: string; category: string; deadline: Deadline; sort: Sort }
export const defaultView: TaskView = { query: '', category: '', deadline: '指定なし', sort: '追加が新しい順' }

function normalizeSearch(value: string) {
  return value.normalize('NFKC').trim().toLowerCase()
}

export function matchesView(todo: Todo, view: TaskView, today: string, nextWeek: string) {
  if (view.category && todo.category !== view.category) return false
  if (view.deadline === '今日が期限' && todo.dueDate !== today) return false
  if (view.deadline === '期限切れ' && (todo.done || !todo.dueDate || todo.dueDate >= today)) return false
  if (view.deadline === '7日以内' && (todo.dueDate < today || todo.dueDate > nextWeek)) return false
  if (view.deadline === '期限なし' && todo.dueDate) return false

  const search = normalizeSearch(view.query)
  return !search || [todo.title, todo.category, todo.notes].some(text => normalizeSearch(text).includes(search))
}

export function compareTodos(a: Todo, b: Todo, sort: Sort): number {
  if (sort === '優先度が高い順') return priorities.indexOf(b.priority) - priorities.indexOf(a.priority)
  if (sort !== '期限が近い順' || a.dueDate === b.dueDate) return 0
  if (!a.dueDate) return 1
  if (!b.dueDate) return -1
  return a.dueDate.localeCompare(b.dueDate)
}

export function localDate(date: Date) {
  return [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
