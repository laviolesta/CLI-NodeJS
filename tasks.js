const fs = require('fs').promises
const path = require('path')
const DATA_PATH = path.resolve(__dirname, 'tasks.json')

async function loadTasks() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf8')
    return JSON.parse(data)
  } catch (err) {
    if (err.code === 'ENOENT') return []
    throw err
  }
}

async function saveTasks(tasks) {
  await fs.writeFile(DATA_PATH, JSON.stringify(tasks, null, 2), 'utf8')
}

async function addTask(text) {
  const tasks = await loadTasks()
  const id = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1
  const task = {
    id,
    text,
    completed: false,
    createdAt: new Date().toISOString()
  }
  tasks.push(task)
  await saveTasks(tasks)
  return task
}

async function listTasks() {
  return await loadTasks()
}

async function markDone(id) {
  const tasks = await loadTasks()
  const t = tasks.find(x => x.id === id)
  if (!t) throw new Error('Tugas tidak ditemukan')
  t.completed = true
  t.completedAt = new Date().toISOString()
  await saveTasks(tasks)
  return t
}

async function removeTask(id) {
  const tasks = await loadTasks()
  const idx = tasks.findIndex(x => x.id === id)
  if (idx === -1) throw new Error('Tugas tidak ditemukan')
  const removed = tasks.splice(idx, 1)[0]
  await saveTasks(tasks)
  return removed
}

module.exports = {
  addTask,
  listTasks,
  markDone,
  removeTask
}