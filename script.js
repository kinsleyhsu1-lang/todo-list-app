// script.js

// Select DOM elements
const input = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');
const filterSelect = document.getElementById('filter');

// Initialize todos from local storage
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Function to save todos to local storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Function to render todos
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo.text;

        // Create edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = () => editTodo(index);

        // Create delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTodo(index);

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        todoList.appendChild(li);
    });
}

// Function to add todo
function addTodo() {
    const text = input.value.trim();
    if (text) {
        todos.push({ text: text });
        saveTodos();
        renderTodos();
        input.value = '';
    }
}

// Function to delete todo
function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

// Function to edit todo
function editTodo(index) {
    const newText = prompt('Edit todo:', todos[index].text);
    if (newText) {
        todos[index].text = newText;
        saveTodos();
        renderTodos();
    }
}

// Filter todos
filterSelect.addEventListener('change', () => {
    const filter = filterSelect.value;
    let filteredTodos;
    if (filter === 'all') {
        filteredTodos = todos;
    } else if (filter === 'completed') {
        // Assuming a completed property exists
        filteredTodos = todos.filter(todo => todo.completed);
    } else {
        filteredTodos = todos.filter(todo => !todo.completed);
    }
    todoList.innerHTML = '';
    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo.text;

        // Create edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = () => editTodo(index);

        // Create delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTodo(index);

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        todoList.appendChild(li);
    });
});

// Add event listener to add button
addButton.addEventListener('click', addTodo);

// Initial render
renderTodos();