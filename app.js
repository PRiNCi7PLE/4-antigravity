const STORAGE_KEY = "antigravity_todos_v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const emptyEl = document.getElementById("empty-state");
const remainingEl = document.getElementById("remaining-text");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterBtns = document.querySelectorAll(".filter-btn");
const countAllEl = document.getElementById("count-all");
const countActiveEl = document.getElementById("count-active");
const countCompletedEl = document.getElementById("count-completed");

let todos = loadTodos();
let currentFilter = "all";
let editingId = null;

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.unshift({
    id: generateId(),
    text: trimmed,
    completed: false,
  });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  if (editingId === id) editingId = null;
  saveTodos();
  render();
}

function updateTodoText(id, nextText) {
  const trimmed = nextText.trim();
  if (!trimmed) {
    deleteTodo(id);
    return;
  }

  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
  editingId = null;
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
}

function getFilteredTodos() {
  if (currentFilter === "active") return todos.filter((t) => !t.completed);
  if (currentFilter === "completed") return todos.filter((t) => t.completed);
  return todos;
}

function createActionButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = className;
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function createTodoItemElement(todo) {
  const li = document.createElement("li");
  li.className = `todo-item${todo.completed ? " completed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";
  checkbox.checked = todo.completed;
  checkbox.setAttribute("aria-label", `${todo.text} 완료 표시`);
  checkbox.addEventListener("change", () => toggleTodo(todo.id));
  li.appendChild(checkbox);

  if (editingId === todo.id) {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "todo-edit-input";
    editInput.value = todo.text;
    editInput.maxLength = 120;
    editInput.setAttribute("aria-label", "할 일 수정");

    let committed = false;
    const commit = () => {
      if (committed) return;
      committed = true;
      updateTodoText(todo.id, editInput.value);
    };

    editInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") commit();
      if (e.key === "Escape") {
        committed = true;
        editingId = null;
        render();
      }
    });
    editInput.addEventListener("blur", commit);
    li.appendChild(editInput);

    requestAnimationFrame(() => {
      editInput.focus();
      editInput.select();
    });
    return li;
  }

  const textSpan = document.createElement("span");
  textSpan.className = "todo-text";
  textSpan.textContent = todo.text;
  textSpan.addEventListener("dblclick", () => {
    editingId = todo.id;
    render();
  });

  const actions = document.createElement("div");
  actions.className = "todo-actions";
  actions.appendChild(
    createActionButton("수정", "btn-icon", () => {
      editingId = todo.id;
      render();
    })
  );
  actions.appendChild(
    createActionButton("삭제", "btn-icon delete", () => deleteTodo(todo.id))
  );

  li.appendChild(textSpan);
  li.appendChild(actions);
  return li;
}

function updateSummary() {
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  countAllEl.textContent = String(todos.length);
  countActiveEl.textContent = String(activeCount);
  countCompletedEl.textContent = String(completedCount);
  remainingEl.textContent = `남은 할 일 ${activeCount}개`;
  clearCompletedBtn.hidden = completedCount === 0;
}

function render() {
  updateSummary();

  const visibleTodos = getFilteredTodos();
  listEl.innerHTML = "";

  visibleTodos.forEach((todo) => {
    listEl.appendChild(createTodoItemElement(todo));
  });

  if (visibleTodos.length === 0) {
    const emptyMessages = {
      all: "등록된 할 일이 없습니다.",
      active: "진행 중인 할 일이 없습니다.",
      completed: "완료된 할 일이 없습니다.",
    };
    emptyEl.textContent = emptyMessages[currentFilter];
    emptyEl.hidden = false;
  } else {
    emptyEl.hidden = true;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    editingId = null;
    filterBtns.forEach((other) => {
      const isSelected = other === btn;
      other.classList.toggle("active", isSelected);
      other.setAttribute("aria-selected", String(isSelected));
    });
    render();
  });
});

clearCompletedBtn.addEventListener("click", clearCompleted);

render();
