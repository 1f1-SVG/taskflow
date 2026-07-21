import { type FormEvent, useEffect, useMemo, useState } from 'react'
import './App.css'

type Filter = 'all' | 'active' | 'completed'

type Task = {
  id: number
  title: string
  completed: boolean
}

const initialTasks: Task[] = [
  { id: 1, title: '认识 React 项目目录', completed: true },
  { id: 2, title: '完成 TaskFlow 第一版', completed: false },
  { id: 3, title: '把项目发布到 GitHub', completed: false },
]

const STORAGE_KEY = 'taskflow.tasks'

function loadTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (!savedTasks) return initialTasks

    const parsedTasks: unknown = JSON.parse(savedTasks)
    if (!Array.isArray(parsedTasks)) return initialTasks

    return parsedTasks.filter(
      (task): task is Task =>
        typeof task === 'object' &&
        task !== null &&
        typeof task.id === 'number' &&
        typeof task.title === 'string' &&
        typeof task.completed === 'boolean',
    )
  } catch {
    return initialTasks
  }
}

const filterLabels: Record<Filter, string> = {
  all: '全部',
  active: '待完成',
  completed: '已完成',
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [filter, tasks])

  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return

    setTasks((currentTasks) => [
      { id: Date.now(), title, completed: false },
      ...currentTasks,
    ])
    setNewTask('')
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  function startEditing(task: Task) {
    setEditingId(task.id)
    setEditingTitle(task.title)
  }

  function saveTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = editingTitle.trim()
    if (!title || editingId === null) return

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingId ? { ...task, title } : task,
      ),
    )
    cancelEditing()
  }

  function cancelEditing() {
    setEditingId(null)
    setEditingTitle('')
  }

  function clearCompleted() {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
  }

  return (
    <main className="app-shell">
      <section className="task-card" aria-labelledby="page-title">
        <header className="app-header">
          <div>
            <p className="eyebrow">MY PRODUCTIVITY</p>
            <h1 id="page-title">TaskFlow</h1>
            <p className="subtitle">把今天要做的事，变成已经完成的事。</p>
          </div>
          <div className="progress" aria-label={`已完成 ${completedCount} 个任务`}>
            <strong>{completedCount}</strong>
            <span>已完成</span>
          </div>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <label className="sr-only" htmlFor="new-task">新任务</label>
          <input
            id="new-task"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="例如：学习 30 分钟 React"
            autoComplete="off"
          />
          <button type="submit">添加任务</button>
        </form>

        <div className="toolbar">
          <div className="filters" aria-label="筛选任务">
            {(Object.keys(filterLabels) as Filter[]).map((filterName) => (
              <button
                className={filter === filterName ? 'active' : ''}
                key={filterName}
                type="button"
                onClick={() => setFilter(filterName)}
              >
                {filterLabels[filterName]}
              </button>
            ))}
          </div>
          <span>{activeCount} 项待完成</span>
        </div>

        {visibleTasks.length > 0 ? (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li className={task.completed ? 'completed' : ''} key={task.id}>
                <button
                  className="check-button"
                  type="button"
                  aria-label={task.completed ? `恢复任务：${task.title}` : `完成任务：${task.title}`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? '✓' : ''}
                </button>
                {editingId === task.id ? (
                  <form className="edit-form" onSubmit={saveTask}>
                    <input
                      value={editingTitle}
                      onChange={(event) => setEditingTitle(event.target.value)}
                      aria-label="编辑任务名称"
                      autoFocus
                    />
                    <button type="submit">保存</button>
                    <button type="button" onClick={cancelEditing}>取消</button>
                  </form>
                ) : (
                  <>
                    <span onDoubleClick={() => startEditing(task)}>{task.title}</span>
                    <div className="task-actions">
                      <button type="button" onClick={() => startEditing(task)}>编辑</button>
                      <button
                        className="delete-button"
                        type="button"
                        aria-label={`删除任务：${task.title}`}
                        onClick={() => deleteTask(task.id)}
                      >
                        删除
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <span>✓</span>
            <h2>这里暂时没有任务</h2>
            <p>添加一项新任务，或者切换其他筛选条件。</p>
          </div>
        )}

        <footer className="app-footer">
          <span>共 {tasks.length} 项任务</span>
          {completedCount > 0 && (
            <button type="button" onClick={clearCompleted}>清除已完成</button>
          )}
        </footer>
      </section>
    </main>
  )
}

export default App
