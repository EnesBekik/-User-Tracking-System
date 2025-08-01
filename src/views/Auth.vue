<template>
  <!-- Login Component -->
  <Login 
    v-if="currentMode === 'login'" 
    @toggle-mode="toggleMode" 
  />
  
  <!-- Register Component -->
  <Register 
    v-else 
    @toggle-mode="toggleMode" 
  />
</template>

<script setup>
import { ref } from 'vue';
import Login from './Login.vue';
import Register from './Register.vue';

// Current mode state
const currentMode = ref('login'); // 'login' or 'register'

// Toggle between login and register
const toggleMode = () => {
  currentMode.value = currentMode.value === 'login' ? 'register' : 'login';
};
</script>