// src/api/albumsApi.js

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const albumsApi = {
  // Belirli bir kullanıcının albümlerini getir
  async getAlbumsByUserId(userId) {
    try {
      const response = await fetch(`${BASE_URL}/users/${userId}/albums`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching albums for user ${userId}:`, error);
      throw error;
    }
  },

  // Tüm albümleri getir
  async getAllAlbums() {
    try {
      const response = await fetch(`${BASE_URL}/albums`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching all albums:', error);
      throw error;
    }
  },

  // Belirli bir albümü getir
  async getAlbumById(albumId) {
    try {
      const response = await fetch(`${BASE_URL}/albums/${albumId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching album ${albumId}:`, error);
      throw error;
    }
  },

  // Albümün fotoğraflarını getir
  async getPhotosByAlbumId(albumId) {
    try {
      const response = await fetch(`${BASE_URL}/albums/${albumId}/photos`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching photos for album ${albumId}:`, error);
      throw error;
    }
  }
};