export const UI = {
  renderTasks(tasks, filter) {
    const taskList = document.getElementById("taskList");

    const filtered = tasks.filter(task =>
      filter === "active" ? !task.completed :
      filter === "completed" ? task.completed : true
    );

    taskList.innerHTML = filtered.map(task => `
      <li class="task-item ${task.completed ? 'completed' : ''}">
        <input type="checkbox"
          ${task.completed ? 'checked' : ''}
          onchange="window.toggleTask(${task.id})">

        <span class="task-text">${task.text}</span>

        <button onclick="window.deleteTask(${task.id})">
          Delete
        </button>
      </li>
    `).join("");
  },

  updateStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("activeTasks").textContent = active;
  }
};
