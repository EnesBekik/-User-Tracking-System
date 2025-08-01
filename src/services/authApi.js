// src/services/authApi.js

// Şu an için mock API kullanıyoruz, gerçek backend'e geçerken bu URL'i değiştirin
const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const authApi = {
  // Login işlemi
  async login(credentials) {
    try {
      // Mock login - gerçek API'ye geçerken bu kısmı değiştirin
      const response = await fetch(`${BASE_URL}/users`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const users = await response.json();
      
      // Email veya username ile kullanıcı ara
      const user = users.find(u => 
        u.email.toLowerCase() === credentials.email.toLowerCase() ||
        u.username.toLowerCase() === credentials.email.toLowerCase()
      );
      
      if (!user) {
        throw new Error('Kullanıcı bulunamadı');
      }
      
      // Mock password check (gerçek API'de backend kontrol edecek)
      if (credentials.password !== 'password') {
        throw new Error('Geçersiz şifre');
      }
      
      // Token oluştur (gerçek API'de backend tarafından gelecek)
      const token = `mock_token_${user.id}_${Date.now()}`;
      
      // Local storage'a kaydet
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_data', JSON.stringify(user));
      
      return {
        success: true,
        user: user,
        token: token,
        message: 'Giriş başarılı'
      };
      
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Giriş yapılırken hata oluştu');
    }
  },

  // Register işlemi
  async register(userData) {
    try {
      // Mock register - gerçek API'ye geçerken POST isteği yapacağız
      const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: userData.name,
          username: userData.username,
          email: userData.email,
          phone: userData.phone || '',
          website: userData.website || '',
          address: {
            street: '',
            suite: '',
            city: '',
            zipcode: '',
            geo: { lat: '', lng: '' }
          },
          company: {
            name: '',
            catchPhrase: '',
            bs: ''
          }
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newUser = await response.json();
      
      // Token oluştur
      const token = `mock_token_${newUser.id}_${Date.now()}`;
      
      // Local storage'a kaydet
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_data', JSON.stringify(newUser));
      
      return {
        success: true,
        user: newUser,
        token: token,
        message: 'Kayıt başarılı'
      };
      
    } catch (error) {
      console.error('Register error:', error);
      throw new Error(error.message || 'Kayıt olurken hata oluştu');
    }
  },

  // Logout işlemi
  logout() {
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      return {
        success: true,
        message: 'Çıkış başarılı'
      };
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Çıkış yapılırken hata oluştu');
    }
  },

  // Token kontrolü
  isAuthenticated() {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    return !!(token && userData);
  },

  // Mevcut kullanıcı bilgilerini getir
  getCurrentUser() {
    try {
      const userData = localStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  },

  // Token'ı getir
  getToken() {
    return localStorage.getItem('auth_token');
  },

  // Şifre sıfırlama (mock)
  async resetPassword(email) {
    try {
      // Mock implementation - gerçek API'de email gönderilecek
      const response = await fetch(`${BASE_URL}/users`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const users = await response.json();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        throw new Error('Bu email adresi ile kayıtlı kullanıcı bulunamadı');
      }
      
      return {
        success: true,
        message: 'Şifre sıfırlama linki email adresinize gönderildi'
      };
      
    } catch (error) {
      console.error('Reset password error:', error);
      throw new Error(error.message || 'Şifre sıfırlama işleminde hata oluştu');
    }
  }
};