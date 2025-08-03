const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory storage for todos
let todos = [
  {
    id: 1,
    text: 'Complete the Todo List project',
    priority: 'high',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 2,
    text: 'Learn EJS templating',
    priority: 'medium',
    completed: true,
    createdAt: new Date()
  },
  {
    id: 3,
    text: 'Practice Express.js',
    priority: 'low',
    completed: false,
    createdAt: new Date()
  }
];

let nextId = 4;

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes

// GET - Display todos with optional filter
app.get('/', (req, res) => {
  const filter = req.query.filter || 'all';
  let filteredTodos = todos;

  if (filter !== 'all') {
    filteredTodos = todos.filter(todo => todo.priority === filter);
  }

  res.render('index', {
    todos: filteredTodos,
    currentFilter: filter,
    title: 'Todo List App'
  });
});

// POST - Add new todo
app.post('/add', (req, res) => {
  const { text, priority } = req.body;
  
  if (!text || text.trim() === '') {
    return res.json({ success: false, message: 'Todo text cannot be empty!' });
  }

  const newTodo = {
    id: nextId++,
    text: text.trim(),
    priority: priority || 'medium',
    completed: false,
    createdAt: new Date()
  };

  todos.push(newTodo);
  res.json({ success: true, message: 'Todo added successfully!' });
});

// PUT - Update todo (edit or toggle completion)
app.put('/update/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { text, priority, completed } = req.body;
  
  const todoIndex = todos.findIndex(todo => todo.id === id);
  
  if (todoIndex === -1) {
    return res.json({ success: false, message: 'Todo not found!' });
  }

  if (text !== undefined) todos[todoIndex].text = text.trim();
  if (priority !== undefined) todos[todoIndex].priority = priority;
  if (completed !== undefined) todos[todoIndex].completed = completed;

  res.json({ success: true, message: 'Todo updated successfully!' });
});

// DELETE - Delete todo
app.delete('/delete/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = todos.findIndex(todo => todo.id === id);
  
  if (todoIndex === -1) {
    return res.json({ success: false, message: 'Todo not found!' });
  }

  todos.splice(todoIndex, 1);
  res.json({ success: true, message: 'Todo deleted successfully!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Todo List App running on http://localhost:${PORT}`);
});

module.exports = app;
