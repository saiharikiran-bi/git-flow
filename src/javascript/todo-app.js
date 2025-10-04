/**
 * Sample Todo Application
 * Demonstrates modern JavaScript features including ES6+, DOM manipulation, and local storage.
 */

class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    bindEvents() {
        const form = document.getElementById('todo-form');
        const input = document.getElementById('todo-input');
        const clearBtn = document.getElementById('clear-completed');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo(input.value.trim());
            input.value = '';
        });

        clearBtn.addEventListener('click', () => {
            this.clearCompleted();
        });
    }

    addTodo(text) {
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.push(todo);
        this.saveTodos();
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveTodos();
        this.render();
    }

    render() {
        const container = document.getElementById('todo-list');
        const stats = document.getElementById('stats');

        // Render todos
        container.innerHTML = this.todos.map(todo => `
            <div class="todo-item ${todo.completed ? 'completed' : ''}">
                <input type="checkbox" 
                       ${todo.completed ? 'checked' : ''} 
                       onchange="todoApp.toggleTodo(${todo.id})">
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button class="delete-btn" onclick="todoApp.deleteTodo(${todo.id})">×</button>
            </div>
        `).join('');

        // Render stats
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const remaining = total - completed;

        stats.innerHTML = `
            <span>Total: ${total}</span>
            <span>Completed: ${completed}</span>
            <span>Remaining: ${remaining}</span>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadTodos() {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TodoApp;
}

