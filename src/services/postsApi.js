// src/api/postsApi.js

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const postsApi = {
  // Belirli bir kullanıcının post'larını getir
  async getPostsByUserId(userId) {
    try {
      const response = await fetch(`${BASE_URL}/users/${userId}/posts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching posts for user ${userId}:`, error);
      throw error;
    }
  },

  // Tüm post'ları getir
  async getAllPosts() {
    try {
      const response = await fetch(`${BASE_URL}/posts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching all posts:', error);
      throw error;
    }
  },

  // Belirli bir post'u getir
  async getPostById(postId) {
    try {
      const response = await fetch(`${BASE_URL}/posts/${postId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching post ${postId}:`, error);
      throw error;
    }
  },

  // Post'un yorumlarını getir
  async getCommentsByPostId(postId) {
    try {
      const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const comments = await response.json();
      
      // Her yoruma random avatar ekle
      return comments.map(comment => ({
        ...comment,
        avatar: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg`
      }));
    } catch (error) {
      console.error(`Error fetching comments for post ${postId}:`, error);
      throw error;
    }
  }
};