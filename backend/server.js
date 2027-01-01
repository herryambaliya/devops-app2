const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// For now the backend also serves the frontend files.
// Later (Docker stage) we will split them into separate containers.
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// In-memory data: it resets every time the server restarts.
// We will replace this with a real database in a later stage.
let tasks = [
  { id: 1, title: 'Learn Docker', done: true },
  { id: 2, title: 'Build a CI pipeline', done: false },
];
let nextId = 3;

// Health check: used later by Docker, Kubernetes and monitoring tools
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const title = (req.body.title || '').trim();
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }
  if (typeof req.body.done === 'boolean') task.done = req.body.done;
  if (typeof req.body.title === 'string' && req.body.title.trim()) {
    task.title = req.body.title.trim();
  }
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'task not found' });
  }
  tasks.splice(index, 1);
  res.status(204).end();
});

// Only start listening when run directly (makes testing easier later)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Task Manager running on http://localhost:${PORT}`);
  });
}

module.exports = app;
