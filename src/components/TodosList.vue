<template>
  <div class="w-full">
    <h3 class="text-lg font-semibold mb-3 flex items-center gap-3">
      Todos
    </h3>
    <ul class="space-y-2">
      <li v-for="todo in todos" :key="todo.id" class="flex items-start gap-2 p-2 bg-white rounded-lg shadow-sm">
        <input 
          type="checkbox" 
          :checked="todo.completed" 
          @change="updateTodoStatus(todo.id, $event.target.checked)"
          class="mt-1 accent-purple-600 flex-shrink-0" 
        />
        <span class="text-sm leading-relaxed" :class="{ 'line-through text-gray-500': todo.completed }">
          {{ todo.title }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

// Props
const props = defineProps({
  todos: {
    type: Array,
    required: true
  },
  userId: {
    type: [String, Number],
    required: true
  }
});

// Todo status management with localStorage
const todoStatus = ref({});

const updateTodoStatus = (todoId, isCompleted) => {
  // Emit event to parent to update the todo
  emit('update-todo', todoId, isCompleted);
  
  // Update local status
  todoStatus.value[todoId] = isCompleted;
  
  // Save to localStorage
  localStorage.setItem(`todoStatus_${props.userId}`, JSON.stringify(todoStatus.value));
};

// Emits
const emit = defineEmits(['update-todo']);

// Load initial todo statuses from localStorage
const loadTodosStatus = () => {
  const saved = localStorage.getItem(`todoStatus_${props.userId}`);
  if (saved) {
    todoStatus.value = JSON.parse(saved);
  }
  
  // Apply saved statuses to todos
  props.todos.forEach(todo => {
    if (todoStatus.value.hasOwnProperty(todo.id)) {
      todo.completed = todoStatus.value[todo.id];
    }
  });
};

// Watch for todos changes to apply saved statuses
watch(() => props.todos, () => {
  loadTodosStatus();
}, { immediate: true });

// Initialize on mount
onMounted(() => {
  loadTodosStatus();
});
</script>