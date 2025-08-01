<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Hesabınıza giriş yapın
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Hesabınız yok mu?
          <button 
            @click="toggleMode" 
            class="font-medium text-purple-600 hover:text-purple-500 focus:outline-none"
          >
            Kayıt olun
          </button>
        </p>
      </div>

      <!-- Form -->
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <!-- Error Message -->
        <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {{ error }}
        </div>

        <!-- Success Message -->
        <div v-if="success" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {{ success }}
        </div>

        <div class="space-y-4">
          <!-- Email/Username -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              Email veya Kullanıcı Adı
            </label>
            <input
              id="email"
              v-model="form.email"
              type="text"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Email veya kullanıcı adı"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">
              Şifre
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Şifre"
            />
          </div>
        </div>

        <!-- Remember Me & Forgot Password -->
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input
              id="remember-me"
              v-model="form.rememberMe"
              type="checkbox"
              class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
            />
            <label for="remember-me" class="ml-2 block text-sm text-gray-900">
              Beni hatırla
            </label>
          </div>

          <div class="text-sm">
            <button
              type="button"
              @click="showForgotPassword = true"
              class="font-medium text-purple-600 hover:text-purple-500 focus:outline-none"
            >
              Şifremi unuttum
            </button>
          </div>
        </div>

        <!-- Submit Button -->
        <div>
          <button
            type="submit"
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-400 disabled:cursor-not-allowed transition-colors"
          >
            <span v-if="loading" class="mr-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            {{ loading ? 'Giriş yapılıyor...' : 'Giriş Yap' }}
          </button>
        </div>
      </form>

      <!-- Demo Credentials -->
      <div class="mt-6 p-4 bg-blue-50 rounded-md">
        <h3 class="text-sm font-medium text-blue-800 mb-2">Demo Hesap Bilgileri:</h3>
        <p class="text-xs text-blue-600">Email: Sincere@april.biz</p>
        <p class="text-xs text-blue-600">Şifre: password</p>
      </div>
    </div>

    <!-- Forgot Password Modal -->
    <div v-if="showForgotPassword" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div class="bg-white w-full max-w-md rounded-lg p-6 shadow-xl">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Şifre Sıfırlama</h3>
        
        <form @submit.prevent="handleForgotPassword">
          <div class="mb-4">
            <label for="reset-email" class="block text-sm font-medium text-gray-700 mb-2">
              Email Adresiniz
            </label>
            <input
              id="reset-email"
              v-model="resetEmail"
              type="email"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              placeholder="Email adresinizi girin"
            />
          </div>
          
          <div class="flex justify-end space-x-2">
            <button
              type="button"
              @click="showForgotPassword = false"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none"
            >
              İptal
            </button>
            <button
              type="submit"
              :disabled="resetLoading"
              class="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none disabled:bg-purple-400"
            >
              {{ resetLoading ? 'Gönderiliyor...' : 'Gönder' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { authApi } from '../services/authApi.js';

const router = useRouter();

// Form data
const form = reactive({
  email: '',
  password: '',
  rememberMe: false
});

// Component state
const loading = ref(false);
const error = ref('');
const success = ref('');
const showForgotPassword = ref(false);
const resetEmail = ref('');
const resetLoading = ref(false);

// Emit for parent component
const emit = defineEmits(['toggle-mode']);

// Toggle between login and register
const toggleMode = () => {
  emit('toggle-mode');
};

// Handle login
const handleLogin = async () => {
  loading.value = true;
  error.value = '';
  success.value = '';
  
  try {
    const response = await authApi.login({
      email: form.email,
      password: form.password
    });
    
    if (response.success) {
      success.value = response.message;
      
      // Redirect to home page after successful login
      setTimeout(() => {
        router.push('/');
      }, 1000);
    }
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

// Handle forgot password
const handleForgotPassword = async () => {
  resetLoading.value = true;
  error.value = '';
  
  try {
    const response = await authApi.resetPassword(resetEmail.value);
    
    if (response.success) {
      success.value = response.message;
      showForgotPassword.value = false;
      resetEmail.value = '';
    }
  } catch (err) {
    error.value = err.message;
  } finally {
    resetLoading.value = false;
  }
};
</script>