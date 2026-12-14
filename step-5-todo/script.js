document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todoForm');
    const input = document.getElementById('todoInput');
    const list = document.getElementById('todoList');
    const taskCount = document.getElementById('taskCount');
    const remainingCount = document.getElementById('remainingCount');
    const clearCompleted = document.getElementById('clearCompleted');
    const filters = document.querySelectorAll('.filter');

    let tasks = loadTasks();
    let activeFilter = 'all';

    function loadTasks() {
        try {
            return JSON.parse(localStorage.getItem('todoTasks')) || [];
        } catch {
            return [];
        }
    }

    function saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    function pluralizeTasks(count) {
        if (count === 1) return '1 задача';
        if (count >= 2 && count <= 4) return `${count} задачи`;
        return `${count} задач`;
    }

    function render() {
        list.replaceChildren();

        const visibleTasks = tasks.filter((task) => {
            if (activeFilter === 'active') return !task.completed;
            if (activeFilter === 'completed') return task.completed;
            return true;
        });

        if (visibleTasks.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'empty-state';
            empty.textContent = activeFilter === 'all'
                ? 'Задач пока нет'
                : 'Нет задач в этой категории';
            list.appendChild(empty);
        } else {
            visibleTasks.forEach((task) => {
                const item = document.createElement('li');
                item.className = `todo-item${task.completed ? ' completed' : ''}`;

                const checkbox = document.createElement('input');
                checkbox.className = 'todo-check';
                checkbox.type = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.setAttribute('aria-label', `Выполнено: ${task.text}`);

                const text = document.createElement('span');
                text.className = 'task-text';
                text.textContent = task.text;

                const deleteButton = document.createElement('button');
                deleteButton.className = 'delete-task';
                deleteButton.type = 'button';
                deleteButton.textContent = '×';
                deleteButton.setAttribute('aria-label', `Удалить задачу: ${task.text}`);

                checkbox.addEventListener('change', () => {
                    task.completed = checkbox.checked;
                    saveTasks();
                    render();
                });

                deleteButton.addEventListener('click', () => {
                    tasks = tasks.filter((itemTask) => itemTask.id !== task.id);
                    saveTasks();
                    render();
                });

                item.append(checkbox, text, deleteButton);
                list.appendChild(item);
            });
        }

        const remaining = tasks.filter((task) => !task.completed).length;
        taskCount.textContent = pluralizeTasks(tasks.length);
        remainingCount.textContent = `${remaining} осталось`;
        clearCompleted.disabled = !tasks.some((task) => task.completed);
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        tasks.unshift({
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            text,
            completed: false
        });

        input.value = '';
        activeFilter = 'all';
        filters.forEach((filter) => {
            filter.classList.toggle('active', filter.dataset.filter === 'all');
        });
        saveTasks();
        render();
        input.focus();
    });

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            activeFilter = filter.dataset.filter;
            filters.forEach((item) => item.classList.toggle('active', item === filter));
            render();
        });
    });

    clearCompleted.addEventListener('click', () => {
        tasks = tasks.filter((task) => !task.completed);
        saveTasks();
        render();
    });

    render();
});
