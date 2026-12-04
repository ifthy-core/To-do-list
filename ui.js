// ui.js: builds and updates the HTML and nothing else.

const list = document.querySelector("#todo-list");
const statusText = document.querySelector("#status");
const countText = document.querySelector("#count");
const formError = document.querySelector("#form-error");
const addButton = document.querySelector("#add-button");

// Shows a message such as loading, error or empty. "" hides it.
export function showStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

export function showFormError(message) {
  formError.textContent = message;
}

export function enableForm() {
  addButton.disabled = false;
}

// Builds one <li> for one task.
function createTodoItem(todo) {
  const item = document.createElement("li");
  item.className = "todo-item";
  item.dataset.id = todo.id;
  if (todo.completed) {
    item.classList.add("completed");
  }

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  const title = document.createElement("span");
  // textContent shows the text as it is, so typed HTML cannot run.
  title.textContent = todo.title;

  label.append(checkbox, title);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";

  item.append(label, deleteButton);
  return item;
}

// Redraws the whole list and the count from the data.
export function renderTodos(todos) {
  list.replaceChildren(...todos.map(createTodoItem));

  const done = todos.filter((todo) => todo.completed).length;
  countText.textContent = `${done} of ${todos.length} completed`;

  showStatus(todos.length === 0 ? "No tasks yet. Add one above." : "");
}
