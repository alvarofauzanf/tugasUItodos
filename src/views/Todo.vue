<template>
  <div>
    <h3>To-Do ⏳</h3>

    <!-- Form Add Todo -->
    <form @submit.prevent="storeTodo(todo)">
      <input 
        v-model="todo.text" 
        type="text" 
        name="text" 
        placeholder="Add task..."
      />

      <!-- Deadline Input -->
      <input 
        v-model="todo.deadline" 
        type="datetime-local" 
        style="margin-left: 8px;"
      />

      <button 
        :disabled="!todo.text" 
        type="submit" 
        style="margin: 0 8px;"
      >
        Add
      </button>
    </form>

    <!-- List To-Do Pending -->
    <div>
      <ul>
        <li 
          v-for="pendingTodo in pendingTodos" 
          :key="pendingTodo.id" 
          style="margin: 8px 0;"
        >
          <span style="margin: 0 8px;">
            {{ pendingTodo.text }}
          </span>

          <!-- Deadline Display -->
          <small 
            v-if="pendingTodo.deadline"
            :style="{
              color: isNearDeadline(pendingTodo.deadline) ? 'red' : 'gray',
              marginRight: '8px'
            }"
          >
            (Due: {{ formatDeadline(pendingTodo.deadline) }})
          </small>

          <button 
            @click="updateTodo({ ...pendingTodo, isCompleted: true })" 
            style="margin: 0 4px;"
          >
            ✅
          </button>

          <button @click="destroyTodo(pendingTodo.id)">❌</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  data: () => ({
    todo: {
      id: null,
      text: null,
      deadline: null,      // <-- NEW FIELD
      isCompleted: false
    }
  }),

  computed: {
    ...mapState(useTodos, [
      'pendingTodos', 
      'completedTodos'
    ])
  },

  methods: {
    ...mapActions(useTodos, [
      'storeTodo', 
      'updateTodo',
      'destroyTodo'
    ]),

    // Format tanggal ke tampilan yang lebih rapi
    formatDeadline(dateTime) {
      return new Date(dateTime).toLocaleString();
    },

    // True jika deadline < 24 jam (supaya warna merah)
    isNearDeadline(dateTime) {
      const oneDay = 24 * 60 * 60 * 1000;
      return (new Date(dateTime) - Date.now()) < oneDay;
    }
  }
}
</script>
