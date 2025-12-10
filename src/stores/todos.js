import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
    notifiedIds: []  // <-- NEW
  }),

  getters: {
    pendingTodos: (state) => state.todos.filter(todo => !todo.isCompleted),
    completedTodos: (state) => state.todos.filter(todo => todo.isCompleted)
  },

  actions: {
    storeTodo(payload) {
      this.todos.push({
        id: this.nextId++,
        text: payload.text,
        deadline: payload.deadline || null,
        isCompleted: false
      })
    },

    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)

      if (index != -1) {
        this.todos[index] = {
          ...this.todos[index],
          text: payload.text,
          deadline: payload.deadline ?? this.todos[index].deadline,
          isCompleted: payload.isCompleted
        }
      }
    },

    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)
      if (index > -1) {
        this.todos.splice(index, 1)
      }
    },

    // --------------------
    // DEADLINE NOTIFIER
    // --------------------
    checkDeadlines() {
      const now = Date.now();

      this.todos.forEach(todo => {
        if (
          todo.deadline &&
          !todo.isCompleted &&
          new Date(todo.deadline) < now &&
          !this.notifiedIds.includes(todo.id)
        ) {
          alert(`⚠️ Woi! Udah lewat deadline: "${todo.text}"`);
          this.notifiedIds.push(todo.id);
        }
      });
    },

    startDeadlineChecker() {
      setInterval(() => {
        this.checkDeadlines();
      }, 30000); // cek tiap 30 detik
    }
  }
})
