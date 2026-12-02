import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { ads } from './ads'
import { AdCard, AdDetail, AdPopup, AdTicker, adHref } from './ads-ui'
import { Dialog } from './dialog'
import { TaskOptions, TaskTools } from './task-fields'
import { compareTodos, defaultView, emptyTask, load, localDate, matchesView } from './todos'
import type { TaskFields, TaskView, Todo } from './todos'
import type { Ad } from './ads'
import './style.css'
import './dashboard.css'

const filters = ['すべて', '未完了', '完了'] as const
type Filter = (typeof filters)[number]
const storageKey = 'adv-todo-app-v1'
const appName = 'AdvTodoApp'
const displayPrice = '¥980,000'

function App() {
  const [initial] = useState(() => load(storageKey))
  const [todos, setTodos] = useState(initial.todos)
  const [premium, setPremium] = useState(initial.premium)
  const [draft, setDraft] = useState(emptyTask)
  const [view, setView] = useState(defaultView)
  const [filter, setFilter] = useState<Filter>('すべて')
  const [editing, setEditing] = useState<Todo | null>(null)
  const [deleted, setDeleted] = useState<{ todo: Todo; nextId?: string } | null>(null)
  const [adIndex, setAdIndex] = useState(0)
  const [modal, setModal] = useState<{ ad: Ad; reason: string } | 'premium' | null>(null)
  const [hash, setHash] = useState(() => window.location.hash)
  const [saveFailed, setSaveFailed] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLElement>(null)
  const completed = todos.filter(todo => todo.done).length
  const now = new Date()
  const today = localDate(now)
  const nextWeek = new Date(now)
  nextWeek.setDate(nextWeek.getDate() + 7)
  const weekLimit = localDate(nextWeek)
  const todayLabel = new Intl.DateTimeFormat('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' }).format(now)
  const pending = todos.length - completed
  const allDone = todos.length > 0 && pending === 0
  const categories = [...new Set(todos.map(todo => todo.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ja'))
  const hasFilters = filter !== 'すべて' || view.query.trim() || view.category || view.deadline !== defaultView.deadline
  const visible = todos.filter(todo =>
    (filter === 'すべて' || todo.done === (filter === '完了')) &&
    matchesView(todo, view, today, weekLimit)
  ).sort((a, b) => compareTodos(a, b, view.sort))
  const detailAd = premium ? undefined : ads.find(ad => adHref(ad) === hash)
  const tickerAd = ads[adIndex % ads.length]

  useEffect(() => {
    function navigate() {
      setHash(window.location.hash)
      setModal(null)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ todos, premium }))
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }, [todos, premium])

  useEffect(() => {
    document.title = detailAd ? `${detailAd.brand} | ${detailAd.title}` : appName
  }, [detailAd])

  function advertise(reason: string) {
    if (premium) return
    setModal({ ad: ads[(adIndex + 3) % ads.length], reason })
    setAdIndex(index => index + 1)
  }

  function add(event: FormEvent) {
    event.preventDefault()
    const title = draft.title.trim()
    if (!title) return
    const todo = { ...draft, id: crypto.randomUUID(), title, category: draft.category.trim(), notes: draft.notes.trim(), done: false }
    setTodos(items => [todo, ...items])
    setDraft(emptyTask)
    resetFilters()
    input.current?.focus()
    advertise('タスクを追加しました')
  }

  function updateDraft(changes: Partial<TaskFields>) {
    setDraft(current => ({ ...current, ...changes }))
  }

  function updateEdit(changes: Partial<TaskFields>) {
    setEditing(current => current && { ...current, ...changes })
  }

  function update(id: string, changes: Partial<Todo>) {
    setTodos(items => items.map(todo => todo.id === id ? { ...todo, ...changes } : todo))
  }

  function updateView(changes: Partial<TaskView>) {
    setView(current => ({ ...current, ...changes }))
  }

  function resetFilters() {
    setFilter('すべて')
    updateView({ query: '', category: '', deadline: defaultView.deadline })
  }

  function saveEdit(event: FormEvent) {
    event.preventDefault()
    if (!editing?.title.trim()) return
    update(editing.id, { ...editing, title: editing.title.trim(), category: editing.category.trim(), notes: editing.notes.trim() })
    setEditing(null)
    advertise('変更を保存しました')
  }

  function remove(todo: Todo) {
    const index = todos.findIndex(item => item.id === todo.id)
    setDeleted({ todo, nextId: todos[index + 1]?.id })
    setTodos(items => items.filter(item => item.id !== todo.id))
    advertise('タスクを削除しました')
  }

  function undoDelete() {
    if (!deleted) return
    setTodos(items => {
      const next = items.findIndex(item => item.id === deleted.nextId)
      const position = next === -1 ? items.length : next
      return [...items.slice(0, position), deleted.todo, ...items.slice(position)]
    })
    setDeleted(null)
    list.current?.focus({ preventScroll: true })
  }

  if (detailAd) return <AdDetail key={detailAd.id} ad={detailAd} />

  return (
    <>
      <header className="top">
        <div className="wrap top-inner">
          <a className="logo" href="#todo" aria-label={`${appName} ホーム`}><span className="logo-mark" aria-hidden="true">✓</span><span>{appName}</span></a>
          <button className="premium" onClick={() => setModal('premium')}>
            {premium ? '広告なしモード中' : '広告を消す'} <span aria-hidden="true">✦</span>
          </button>
        </div>
      </header>
      {!premium && <AdTicker ad={tickerAd} />}
      <main id="todo" className={`wrap layout ${premium ? 'clean' : ''}`}>
        <section className="workspace" aria-labelledby="heading">
          <div className="hero">
            <div>
              <time dateTime={today}>{todayLabel}</time>
              <h1 id="heading">やること</h1>
            </div>
            <div className={`counter${allDone ? ' counter-complete' : ''}`}>
              <div><span>進捗</span><strong>{completed} <small>/ {todos.length} 件完了</small></strong></div>
              <progress aria-label="タスクの進捗" max={todos.length || 1} value={completed} />
              {allDone && <p className="counter-celebration" role="status">✦ 全件完了！</p>}
            </div>
          </div>
          <form className="add" onSubmit={add}>
            <label className="composer-title" htmlFor="new-task">新しいタスク</label>
            <div className="add-main">
              <input id="new-task" ref={input} placeholder="例：レポートを提出する" required maxLength={160} value={draft.title} onChange={event => updateDraft({ title: event.target.value })} />
              <button className="primary" disabled={!draft.title.trim()}>＋ 追加</button>
            </div>
            <TaskOptions task={draft} categories={categories} onChange={updateDraft} />
          </form>
          {saveFailed && <p role="alert">ブラウザーに保存できませんでした。再読み込みすると変更が失われる場合があります。</p>}
          <section className="list-panel" aria-label="タスク一覧" ref={list} tabIndex={-1}>
            <div className="filters" role="group" aria-label="タスクの絞り込み">
              {filters.map((option, index) => (
                <button key={option} aria-pressed={filter === option} onClick={() => {
                  if (filter === option) return
                  setFilter(option)
                  advertise(`${option}のタスクを表示しました`)
                }}>{option} <span>{[todos.length, pending, completed][index]}</span></button>
              ))}
            </div>
            <TaskTools view={view} categories={categories} onChange={updateView} />
            {deleted && (
              <div className="undo-bar">
                <p role="status">「{deleted.todo.title}」を削除しました</p>
                <button className="task-action" type="button" onClick={undoDelete}>取り消す</button>
              </div>
            )}
            {visible.length > 0 ? (
              <ul className="tasks">
                {visible.map(todo => (
                  <li className={todo.done ? 'done' : ''} key={todo.id}>
                    <label className="task">
                      <input type="checkbox" checked={todo.done} onChange={event => {
                        const done = event.target.checked
                        update(todo.id, { done })
                        advertise(done ? 'タスクを完了しました' : 'タスクを未完了に戻しました')
                      }} />
                      <span className="task-content">
                        <span className="task-name">{todo.title}</span>
                        {(todo.dueDate || todo.priority !== '普通' || todo.category) && (
                          <span className="task-meta">
                            {todo.category && <span className="task-category">{todo.category}</span>}
                            {todo.priority !== '普通' && <span className={`priority ${todo.priority === '高' ? 'high' : 'low'}`}>優先度 {todo.priority}</span>}
                            {todo.dueDate && <time className={!todo.done && todo.dueDate <= today ? 'due-soon' : undefined} dateTime={todo.dueDate}>
                              {todo.done ? '期限' : todo.dueDate < today ? '期限超過' : todo.dueDate === today ? '今日まで' : '期限'} {todo.dueDate.replaceAll('-', '/')}
                            </time>}
                          </span>
                        )}
                      </span>
                    </label>
                    <button className="task-action" aria-label={`${todo.title}を編集`} onClick={() => setEditing(todo)}>編集</button>
                    <button className="task-action delete" aria-label={`${todo.title}を削除`} onClick={() => remove(todo)}>削除</button>
                    {todo.notes && (
                      <details className="task-note">
                        <summary>メモ</summary>
                        <p>{todo.notes}</p>
                      </details>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty">
                <span aria-hidden="true">✓</span>
                <strong>{todos.length ? '該当するタスクはありません' : 'まだタスクがありません'}</strong>
                {hasFilters && <button className="task-action" type="button" onClick={resetFilters}>絞り込みを解除</button>}
              </div>
            )}
          </section>
          {!premium && <div className="workspace-ad">
            <AdCard ad={ads[(adIndex + 2) % ads.length]} billboard />
          </div>}
        </section>
        {!premium && <aside className="dashboard-ads" aria-label="スポンサー広告">
          <h2 className="aside-title">スポンサー広告</h2>
          {[0, 1].map(offset => {
            const ad = ads[(adIndex + offset) % ads.length]
            return <AdCard key={ad.id} ad={ad} />
          })}
        </aside>}
      </main>
      <footer className="wrap footer"><span>タスクはこのブラウザーに保存されます</span></footer>
      {editing && <Dialog onClose={() => setEditing(null)}>
        <h2 id="dialog-title">タスクを編集</h2>
        <form className="edit" onSubmit={saveEdit}>
          <label>タスク名<input required maxLength={160} value={editing.title} onChange={event => updateEdit({ title: event.target.value })} /></label>
          <TaskOptions task={editing} categories={categories} onChange={updateEdit} expanded />
          <button className="primary" disabled={!editing.title.trim()}>保存</button>
        </form>
      </Dialog>}
      {modal === 'premium' && <Dialog onClose={() => setModal(null)}>
        <p className="eyebrow">{appName} Plus</p>
        <h2 id="dialog-title">広告なしモード</h2>
        {premium ? <p>広告なしモードが有効です。</p> : (
          <>
            <dl className="premium-price">
              <div><dt>表示価格（税込・デモ）</dt><dd>{displayPrice}</dd></div>
              <div><dt>実際の請求額</dt><dd>¥0</dd></div>
            </dl>
            <p>購入デモです。支払情報の入力や決済はありません。</p>
          </>
        )}
        <button className="primary wide" onClick={() => {
          if (premium && hash.startsWith('#ad/')) window.location.hash = 'todo'
          setPremium(!premium)
          setModal(null)
        }}>{premium ? '広告ありモードに戻す' : '無料で広告なしに切り替える'}</button>
      </Dialog>}
      {modal && modal !== 'premium' && <AdPopup key={modal.ad.id} {...modal} onClose={() => setModal(null)} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
