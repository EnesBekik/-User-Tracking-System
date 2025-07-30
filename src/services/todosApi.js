// src/api/todosApi.js

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const todosApi = {
  // Belirli bir kullanıcının todo'larını getir
  async getTodosByUserId(userId) {
    try {
      const response = await fetch(`${BASE_URL}/users/${userId}/todos`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching todos for user ${userId}:`, error);
      throw error;
    }
  },

  // Tüm todo'ları getir
  async getAllTodos() {
    try {
      const response = await fetch(`${BASE_URL}/todos`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching all todos:', error);
      throw error;
    }
  },

  // Belirli bir todo'yu getir
  async getTodoById(todoId) {
    try {
      const response = await fetch(`${BASE_URL}/todos/${todoId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching todo ${todoId}:`, error);
      throw error;
    }
  },

  // Todo'yu güncelle (local state için, API'ye gönderme)
  async updateTodo(todoId, updates) {
    try {
      const response = await fetch(`${BASE_URL}/todos/${todoId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error updating todo ${todoId}:`, error);
      throw error;
    }
  }
};