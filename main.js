// main.js: connects api.js and ui.js, and holds the data.

import { fetchTodos } from "./api.js";
import { renderTodos, showStatus, showFormError, enableForm } from "./ui.js";

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");

// The tasks live in memory only. A refresh loads them again.
let todos = [];
let nextId = 1;

async function loadTodos() {
  showStatus("Loading tasks...");

  try {
    todos = await fetchTodos();
    // New tasks get an id bigger than any id from the API.
    nextId = Math.max(0, ...todos.map((todo) => todo.id)) + 1;
    renderTodos(todos);
    enableForm();
  } catch (error) {
    console.error(error); // technical details are for the developer
    showStatus("Could not load your tasks. Check your internet connection and refresh the page.", true);
  }
}

function addTodo(event) {
  event.preventDefault(); // stop the form from reloading the page

  const title = input.value.trim();
  if (title === "") {
    showFormError("Please type a task title first.");
    return;
  }

  todos.push({ id: nextId, title: title, completed: false });
  nextId += 1;

  showFormError("");
  input.value = "";
  renderTodos(todos);
}

// Finds the id of the task that was clicked.
function getClickedId(element) {
  return Number(element.closest(".todo-item").dataset.id);
}

function toggleTodo(event) {
  const id = getClickedId(event.target);
  const todo = todos.find((item) => item.id === id);
  todo.completed = event.target.checked;
  renderTodos(todos);
}

function deleteTodo(event) {
  if (!event.target.matches(".delete-button")) {
    return;
  }

  const id = getClickedId(event.target);
  todos = todos.filter((item) => item.id !== id);
  renderTodos(todos);
}

form.addEventListener("submit", addTodo);

// One listener on the list works for every task, including new ones.
list.addEventListener("change", toggleTodo);
list.addEventListener("click", deleteTodo);

loadTodos();
