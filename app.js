const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let todos = [];

// ADD
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});

function addTodo() {
  const text = todoInput.value.trim();
  if (text === '') return;

  todos.push(text);
  todoInput.value = '';
  renderTodos();
}

// RENDER
function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = todo;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.onclick = () => editTodo(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => deleteTodo(index);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    todoList.appendChild(li);
  });
}

// EDIT
function editTodo(index) {
  const newText = prompt('Task edit karo:', todos[index]);
  if (newText !== null && newText.trim() !== '') {
    todos[index] = newText.trim();
    renderTodos();
  }
}

// DELETE
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}