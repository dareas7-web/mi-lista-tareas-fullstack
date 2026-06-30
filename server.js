const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// File path for JSON database
const DATA_FILE = path.join(__dirname, 'todos.json');

// Helper to read todos
function readTodos() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            return [];
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data) || [];
    } catch (error) {
        console.error("Error reading todos file:", error);
        return [];
    }
}

// Helper to write todos
function writeTodos(todos) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing todos file:", error);
    }
}

// GET /api/todos
app.get('/api/todos', (req, res) => {
    res.json(readTodos());
});

// POST /api/todos
app.post('/api/todos', (req, res) => {
    const todos = readTodos();
    const newTodo = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };
    if (!newTodo.text) {
        return res.status(400).json({ error: 'Text is required' });
    }
    todos.unshift(newTodo);
    writeTodos(todos);
    res.status(201).json(newTodo);
});

// PUT /api/todos/:id
app.put('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    
    if (req.body.text !== undefined) todos[index].text = req.body.text;
    if (req.body.completed !== undefined) todos[index].completed = req.body.completed;
    
    writeTodos(todos);
    res.json(todos[index]);
});

// DELETE /api/todos/:id
app.delete('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todos = readTodos();
    const filtered = todos.filter(t => t.id !== id);
    if (todos.length === filtered.length) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    writeTodos(filtered);
    res.json({ message: 'Todo deleted successfully' });
});

// DELETE /api/todos (clear completed)
app.delete('/api/todos', (req, res) => {
    const todos = readTodos();
    const filtered = todos.filter(t => !t.completed);
    writeTodos(filtered);
    res.json({ message: 'Completed todos cleared successfully' });
});

// Serve static frontend files
app.use(express.static(path.join(__dirname)));

// Serve index.html for any other requests (fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
