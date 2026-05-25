const todoForm =
  document.getElementById('todo-form');

const todoInput =
  document.getElementById('todo-input');

const todoList =
  document.getElementById('todo-list');

const filterButtons =
  document.querySelectorAll('.filter-btn');

const taskCount =
  document.getElementById('task-count');

const clearCompletedBtn =
  document.getElementById('clear-completed');

let todos =
  JSON.parse(localStorage.getItem('todos')) || [];

let currentFilter = 'all';


/* =========================
SAVE TO LOCAL STORAGE
========================= */

function saveTodos() {

  localStorage.setItem(
    'todos',
    JSON.stringify(todos)
  );

}


/* =========================
RENDER TODOS
========================= */

function renderTodos() {

  todoList.innerHTML = '';

  let filteredTodos = todos;

  if (currentFilter === 'active') {

    filteredTodos =
      todos.filter(todo => !todo.completed);

  }

  if (currentFilter === 'completed') {

    filteredTodos =
      todos.filter(todo => todo.completed);

  }

  filteredTodos.forEach(todo => {

    const li =
      document.createElement('li');

    li.className =
      `todo-item ${todo.completed ? 'completed' : ''}`;

    li.dataset.id =
      todo.id;

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="todo-actions">

        <button class="complete-btn">

          ${todo.completed ? 'Undo' : 'Done'}

        </button>

        <button class="delete-btn">

          Delete

        </button>

      </div>
    `;

    todoList.appendChild(li);

  });

  updateTaskCount();

}


/* =========================
UPDATE COUNT
========================= */

function updateTaskCount() {

  const activeTasks =
    todos.filter(todo => !todo.completed).length;

  taskCount.textContent =
    `${activeTasks} active task(s)`;

}


/* =========================
ADD TODO
========================= */

todoForm.addEventListener('submit', (e) => {

  e.preventDefault();

  const text =
    todoInput.value.trim();

  if (!text) return;

  const newTodo = {

    id: Date.now(),

    text,

    completed: false

  };

  todos.push(newTodo);

  saveTodos();

  renderTodos();

  todoInput.value = '';

});


/* =========================
EVENT DELEGATION
========================= */

todoList.addEventListener('click', (e) => {

  const item =
    e.target.closest('.todo-item');

  if (!item) return;

  const id =
    Number(item.dataset.id);

  const todo =
    todos.find(todo => todo.id === id);

  if (!todo) return;

  /* COMPLETE */

  if (e.target.classList.contains('complete-btn')) {

    todo.completed =
      !todo.completed;

  }

  /* DELETE */

  if (e.target.classList.contains('delete-btn')) {

    todos =
      todos.filter(todo => todo.id !== id);

  }

  saveTodos();

  renderTodos();

});


/* =========================
FILTERS
========================= */

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    filterButtons.forEach(btn =>
      btn.classList.remove('active')
    );

    button.classList.add('active');

    currentFilter =
      button.dataset.filter;

    renderTodos();

  });

});


/* =========================
CLEAR COMPLETED
========================= */

clearCompletedBtn.addEventListener('click', () => {

  todos =
    todos.filter(todo => !todo.completed);

  saveTodos();

  renderTodos();

});


/* =========================
INITIAL RENDER
========================= */

renderTodos();