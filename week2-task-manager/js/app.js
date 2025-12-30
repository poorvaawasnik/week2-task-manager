import { Storage } from "./storage.js";
import { UI } from "./ui.js";
import { generateId, validateText } from "./utils.js";

let tasks = Storage.load();
let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const filterButtons = document.querySelectorAll(".filters button");

function render() {
  UI.renderTasks(tasks, currentFilter);
  UI.updateStats(tasks);
  Storage.save(tasks);
}

taskForm.addEventListener("submit", e => {
  e.preventDefault();

  if (!validateText(taskInput.value)) return alert("Task cannot be empty");

  tasks.push({
    id: generateId(),
    text: taskInput.value.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  });

  taskInput.value = "";
  render();
});

window.toggleTask = (id) => {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  render();
};

window.deleteTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
  render();
};

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
