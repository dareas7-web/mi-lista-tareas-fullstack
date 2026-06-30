const API_URL = '/api/todos';

// Elementos del DOM
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const itemsLeft = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const inputError = document.getElementById('input-error');

// Estado de la Aplicación
let todos = [];
let currentFilter = 'all'; // Puede ser: 'all', 'active', 'completed'

// --- FUNCIONES DE PERSISTENCIA ---

// Cargar tareas desde el backend
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);
        todos = await response.json();
        renderTodos();
    } catch (error) {
        console.error("Error al cargar las tareas:", error);
    }
}

// --- LOGICA PRINCIPAL DE LA APP ---

// Renderizar la lista de tareas en base al filtro seleccionado
function renderTodos() {
    // Filtrar las tareas
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true; // 'all'
    });

    // Limpiar contenedor
    todoList.innerHTML = '';

    // Manejar estado vacío
    if (filteredTodos.length === 0) {
        emptyState.style.display = 'flex';
        // Ajustar mensaje de estado vacío según el filtro activo
        const emptyMsg = emptyState.querySelector('p');
        if (currentFilter === 'active') {
            emptyMsg.textContent = 'No tienes tareas pendientes.';
        } else if (currentFilter === 'completed') {
            emptyMsg.textContent = 'No hay tareas completadas.';
        } else {
            emptyMsg.textContent = 'No hay tareas. ¡Agrega una arriba!';
        }
    } else {
        emptyState.style.display = 'none';
    }

    // Crear elementos para cada tarea
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        // Contenedor principal del contenido de la tarea
        const itemContent = document.createElement('div');
        itemContent.className = 'todo-item-content';

        // Checkbox personalizado
        const checkbox = document.createElement('div');
        checkbox.className = 'custom-checkbox';
        checkbox.setAttribute('role', 'checkbox');
        checkbox.setAttribute('aria-checked', todo.completed);
        checkbox.setAttribute('tabindex', '0');
        checkbox.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;

        // Eventos para el checkbox
        checkbox.addEventListener('click', () => toggleTodo(todo.id));
        checkbox.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                toggleTodo(todo.id);
            }
        });

        // Texto de la tarea
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;

        // Armar el contenido
        itemContent.appendChild(checkbox);
        itemContent.appendChild(textSpan);

        // Botón de eliminar (SVG papelera)
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.setAttribute('aria-label', `Eliminar tarea: ${todo.text}`);
        deleteBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
        `;
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id, li));

        // Armar el item final
        li.appendChild(itemContent);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });

    // Actualizar contadores y visibilidad de controles en el footer
    updateFooter();
}

// Actualizar estadísticas de la lista
function updateFooter() {
    // Cantidad de tareas activas (pendientes)
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? 'pendiente' : 'pendientes'}`;

    // Mostrar/ocultar botón para limpiar completadas si existen completadas
    const completedCount = todos.filter(todo => todo.completed).length;
    if (completedCount > 0) {
        clearCompletedBtn.style.visibility = 'visible';
        clearCompletedBtn.style.opacity = '1';
    } else {
        clearCompletedBtn.style.visibility = 'hidden';
        clearCompletedBtn.style.opacity = '0';
    }
}

// Agregar una nueva tarea
async function addTodo() {
    const text = todoInput.value.trim();

    // Validación
    if (!text) {
        todoForm.classList.add('invalid');
        todoInput.focus();
        return;
    }

    // Resetear estado de error si es válido
    todoForm.classList.remove('invalid');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });
        
        if (response.ok) {
            const newTodo = await response.json();
            todos.unshift(newTodo); // Añadir al inicio
            renderTodos();
            
            // Limpiar input y enfocar de nuevo
            todoInput.value = '';
            todoInput.focus();
        }
    } catch (error) {
        console.error("Error al agregar la tarea:", error);
    }
}

// Alternar el estado (completado/pendiente) de una tarea
async function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: !todo.completed })
        });

        if (response.ok) {
            const updatedTodo = await response.json();
            todos = todos.map(t => t.id === id ? updatedTodo : t);
            renderTodos();
        }
    } catch (error) {
        console.error("Error al actualizar la tarea:", error);
    }
}

// Eliminar una tarea con animación fluida
function deleteTodo(id, element) {
    // Añadir clase para la animación de salida
    element.classList.add('removing');

    // Esperar a que la animación termine antes de eliminarla del DOM y del estado
    element.addEventListener('animationend', async () => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                todos = todos.filter(todo => todo.id !== id);
                renderTodos();
            }
        } catch (error) {
            console.error("Error al eliminar la tarea:", error);
        }
    }, { once: true });
}

// Eliminar todas las tareas completadas
function clearCompleted() {
    // Encontrar todos los elementos visuales completados para animarlos antes de borrar
    const completedElements = todoList.querySelectorAll('.todo-item.completed');
    
    if (completedElements.length === 0) return;

    let animatedCount = 0;
    completedElements.forEach(element => {
        element.classList.add('removing');
        element.addEventListener('animationend', async () => {
            animatedCount++;
            // Cuando la animación termine en todos, actualizamos el estado
            if (animatedCount === completedElements.length) {
                try {
                    const response = await fetch(API_URL, {
                        method: 'DELETE'
                    });
                    if (response.ok) {
                        todos = todos.filter(todo => !todo.completed);
                        renderTodos();
                    }
                } catch (error) {
                    console.error("Error al limpiar tareas completadas:", error);
                }
            }
        }, { once: true });
    });
}

// --- EVENT LISTENERS ---

// Escuchador de envío del formulario
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTodo();
});

// Limpiar error al escribir
todoInput.addEventListener('input', () => {
    if (todoInput.value.trim()) {
        todoForm.classList.remove('invalid');
    }
});

// Escuchador para los botones de filtrado
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

// Limpiar completadas
clearCompletedBtn.addEventListener('click', clearCompleted);

// Render inicial al cargar la página
fetchTodos();
