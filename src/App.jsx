import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : [
      { id: '1', text: 'Buy groceries', completed: false, group: 'Work' },
      { id: '2', text: 'Finish work report', completed: false, group: 'Work' },
    ]
  })
  const [text, setText] = useState('')
  const [group, setGroup] = useState('Work')
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('All')

  const groups = ['Work', 'Personal', 'Shopping']

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return

    setTasks(prev => [
      { id: Date.now().toString(), text: value, completed: false, group },
      ...prev,
    ])
    setText('')
  }

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    const matchesGroup = selectedGroup === 'All' ? true : task.group === selectedGroup
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase())
    return matchesGroup && matchesSearch
  })

  return (
    <div className="container">
      <aside className="sidebar">
        <h3>Groups</h3>
        <button
          className={`group-btn ${selectedGroup === 'All' ? 'active' : ''}`}
          onClick={() => setSelectedGroup('All')}
        >
          All
        </button>
        {groups.map(g => (
          <button
            key={g}
            className={`group-btn ${selectedGroup === g ? 'active' : ''}`}
            onClick={() => setSelectedGroup(g)}
          >
            {g}
          </button>
        ))}
      </aside>

      <main className="app">
        <h1>Todo List</h1>

        <input
          type="text"
          placeholder="Search tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        <form onSubmit={addTask} className="form">
          <input
            type="text"
            placeholder="Add a task"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="group-select"
          >
            {groups.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <button type="submit">Add</button>
        </form>

        {filteredTasks.length === 0 ? (
          <p className="empty">No tasks yet.</p>
        ) : (
          <ul className="list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={`item ${task.completed ? 'done' : ''}`}>
                <div className="task-content">
                  <label>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span>{task.text}</span>
                  </label>
                  <span className="task-group">{task.group}</span>
                </div>
                <button type="button" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App
