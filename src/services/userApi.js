const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const userApi = {
  // Tüm kullanıcıları getir
  async getAllUsers() {
    try {
      const response = await fetch(`${BASE_URL}/users`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

   // Belirli bir kullanıcıyı getir
  async getUserById(userId) {
    try {
      const response = await fetch(`${BASE_URL}/users/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching user ${userId}:`, error);
      throw error;
    }
  },

  // Kullanıcı fotoğrafını generate et
  getUserPhoto(userId) {
    const userImageMap = {
      1: 32,
      2: 45,
      3: 67,
    };
    const imageNumber = userImageMap[userId] || (userId % 100);
    return `https://randomuser.me/api/portraits/men/${imageNumber}.jpg`;
  }
};