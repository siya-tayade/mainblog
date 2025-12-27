document.addEventListener('DOMContentLoaded', () => {
  const todoInput = document.getElementById('todoInput');
  const addTodoBtn = document.getElementById('addTodoBtn');
  const todoList = document.getElementById('todoList');
  const completedCountSpan = document.getElementById('completedCount');
  const totalCountSpan = document.getElementById('totalCount');

  const STORAGE_KEY = 'blog_todos';

  function getTodos() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }

  function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    renderTodos();
  }

  function renderTodos() {
    const todos = getTodos();
    todoList.innerHTML = '';
    
    let completed = 0;

    todos.forEach((todo, index) => {
      if (todo.completed) completed++;

      const item = document.createElement('div');
      item.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      
      item.innerHTML = `
        <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})">
        <span>${todo.text}</span>
        <button onclick="deleteTodo(${index})">&times;</button>
      `;
      
      todoList.appendChild(item);
    });

    completedCountSpan.textContent = completed;
    totalCountSpan.textContent = todos.length;
  }

  function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
      const todos = getTodos();
      todos.push({ text, completed: false });
      saveTodos(todos);
      todoInput.value = '';
    }
  }

  // Expose global functions for inline onclick handlers
  window.toggleTodo = (index) => {
    const todos = getTodos();
    todos[index].completed = !todos[index].completed;
    saveTodos(todos);
  };

  window.deleteTodo = (index) => {
    const todos = getTodos();
    todos.splice(index, 1);
    saveTodos(todos);
  };

  addTodoBtn.addEventListener('click', addTodo);
  todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
  });

  // Initial Render
  renderTodos();
});
