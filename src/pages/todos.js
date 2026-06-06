import Auth from "../services/auth.js";
import location from "../services/location.js";
import loading from "../services/loading.js";
import TodoService from "../services/todo.js";

let todos = [];
let pendingUpdates = new Map();


function renderTodos() {
    const container = document.getElementById('todos-list');
    
    if (!container) return;
    
    if (todos.length === 0) {
        container.innerHTML = '<div class="empty-state">Задач еще нет</div>';
        return;
    }
    
    const sortedTodos = [...todos].sort((a, b) => {
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        return b.id - a.id;
    });
    
    container.innerHTML = sortedTodos.map(todo => `
        <div class="todo-item" data-todo-id="${todo.id}">
            <input 
                type="checkbox" 
                class="todo-item__checkbox"
                ${todo.completed ? 'checked' : ''}
                data-todo-checkbox="${todo.id}"
            >
            <span class="todo-item__text ${todo.completed ? 'todo-item__text--completed' : ''}">
                ${escapeHtml(todo.description)}
            </span>
            <button 
                class="todo-item__delete"
                data-todo-delete="${todo.id}"
            >×</button>
        </div>
    `).join('');
    
    attachEventListeners();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showError(message) {
    const container = document.getElementById('todos-list');
    if (container) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        
        const oldError = container.querySelector('.error-message');
        if (oldError) oldError.remove();
        
        container.insertBefore(errorDiv, container.firstChild);
        
        setTimeout(() => {
            if (errorDiv.parentNode) errorDiv.remove();
        }, 3000);
    }
}

async function loadTodos() {
    try {
        console.log('Загрузка');
        const loadedTodos = await TodoService.getAll();
        todos = loadedTodos;
        renderTodos();
        console.log('Загружено', todos.length);
    } catch (error) {
        console.error('Ошибка загрузки', error);
        showError('Ошибка загрузки');
        throw error;
    }
}

async function addTodo(description) {
    if (!description || description.trim() === '') {
        showError('Введите описание');
        return false;
    }
    
    try {
        const newTodo = await TodoService.create(description.trim());
        todos.unshift(newTodo);
        renderTodos();
        
        const input = document.getElementById('todo-description');
        if (input) input.value = '';
        
        return true;
    } catch (error) {
        console.error('Ошибка', error);
        showError('Не удалось добавить задачу');
        return false;
    }
}

async function updateTodoStatus(id, completed) {
    if (pendingUpdates.has(id)) {
        console.log('Обновление в процессе', id);
        return false;
    }
    
    pendingUpdates.set(id, true);
    
    const todoElement = document.querySelector(`[data-todo-id="${id}"]`);
    if (todoElement) {
        todoElement.classList.add('todo-item--loading');
    }
    
    try {
        const updatedTodo = await TodoService.update(id, completed);
        
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        renderTodos();
        return true;
    } catch (error) {
        console.error('Ошибка', error);
        showError('Не удалось изменить статус');
        
        renderTodos();
        return false;
    } finally {
        pendingUpdates.delete(id);
        if (todoElement) {
            todoElement.classList.remove('todo-item--loading');
        }
    }
}

async function deleteTodo(id) {
    if (!confirm('Удалить эту задачу?')) {
        return false;
    }
    
    const todoElement = document.querySelector(`[data-todo-id="${id}"]`);
    if (todoElement) {
        todoElement.classList.add('todo-item--loading');
    }
    
    try {
        await TodoService.delete(id);
        
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        
        return true;
    } catch (error) {
        console.error('Ошибка удаления', error);
        showError('Не удалось удалить задачу');
        
        if (todoElement) {
            todoElement.classList.remove('todo-item--loading');
        }
        return false;
    }
}

function attachEventListeners() {
    document.querySelectorAll('[data-todo-checkbox]').forEach(checkbox => {
        checkbox.removeEventListener('change', handleCheckboxChange);
        checkbox.addEventListener('change', handleCheckboxChange);
    });
    
    document.querySelectorAll('[data-todo-delete]').forEach(button => {
        button.removeEventListener('click', handleDeleteClick);
        button.addEventListener('click', handleDeleteClick);
    });
}

function handleCheckboxChange(event) {
    const checkbox = event.target;
    const todoId = parseInt(checkbox.getAttribute('data-todo-checkbox'));
    const isCompleted = checkbox.checked;
    
    updateTodoStatus(todoId, isCompleted);
}

function handleDeleteClick(event) {
    const button = event.target;
    const todoId = parseInt(button.getAttribute('data-todo-delete'));
    
    deleteTodo(todoId);
}

const init = async () => {
    const { ok: isLogged } = await Auth.me();
    
    if (!isLogged) {
        return location.login();
    } else {
        loading.stop();
    }
    
    await loadTodos();
    
    const form = document.getElementById('todo-form');
    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const input = document.getElementById('todo-description');
            if (input) {
                await addTodo(input.value);
            }
        });
    }
};

if (document.readyState === 'loading') {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}