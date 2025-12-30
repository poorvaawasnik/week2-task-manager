export const Storage = {
  load() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  },

  save(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
};
