<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Hesap oluşturun
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Zaten hesabınız var mı?
          <button 
            @click="toggleMode" 
            class="font-medium text-purple-600 hover:text-purple-500 focus:outline-none"
          >
            Giriş yapın
          </button>
        </p>
      </div>

      <!-- Form -->
      <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
        <!-- Error Message -->
        <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {{ error }}
        </div>

        <!-- Success Message -->
        <div v-if="success" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {{ success }}
        </div>

        <div class="space-y-4">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">
              Ad Soyad *
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Ad Soyad"
            />
          </div>

          <!-- Username -->
          <div>
            <label for="username" class="block text-sm font-medium text-gray-700">
              Kullanıcı Adı *
            </label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Kullanıcı adı"
              @input="validateUsername"
            />
            <p v-if="usernameError" class="mt-1 text-sm text-red-600">{{ usernameError }}</p>
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              Email *
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Email adresi"
              @input="validateEmail"
            />
            <p v-if="emailError" class="mt-1 text-sm text-red-600">{{ emailError }}</p>
          </div>

          <!-- Phone -->
          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700">
              Telefon
            </label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Telefon numarası (opsiyonel)"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">
              Şifre *
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Şifre"
              @input="validatePassword"
            />
            <div class="mt-1 text-xs text-gray-600">
              <p :class="{ 'text-green-600': passwordChecks.length, 'text-red-600': !passwordChecks.length }">
                • En az 6 karakter
              </p>
              <p :class="{ 'text-green-600': passwordChecks.uppercase, 'text-red-600': !passwordChecks.uppercase }">
                • En az bir büyük harf
              </p>
              <p :class="{ 'text-green-600': passwordChecks.number, 'text-red-600': !passwordChecks.number }">
                • En az bir rakam
              </p>
            </div>
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
              Şifre Tekrar *
            </label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              required
              class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
              placeholder="Şifre tekrar"
              @input="validateConfirmPassword"
            />
            <p v-if="confirmPasswordError" class="mt-1 text-sm text-red-600">{{ confirmPasswordError }}</p>
          </div>
        </div>

        <!-- Terms and Conditions -->
        <div class="flex items-start">
          <input
            id="terms"
            v-model="form.acceptTerms"
            type="checkbox"
            required
            class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded mt-1"
          />
          <label for="terms" class="ml-2 block text-sm text-gray-900">
            <span class="text-purple-600 hover:text-purple-500 cursor-pointer">Kullanım koşulları</span> ve 
            <span class="text-purple-600 hover:text-purple-500 cursor-pointer">gizlilik politikasını</span> kabul ediyorum.
          </label>
        </div>

        <!-- Submit Button -->
        <div>
          <button
            type="submit"
            :disabled="loading || !isFormValid"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-400 disabled:cursor-not-allowed transition-colors"
          >
            <span v-if="loading" class="mr-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            {{ loading ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { authApi } from '../services/authApi.js';

const router = useRouter();

// Form data
const form = reactive({
  name: '',
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
});

// Component state
const loading = ref(false);
const error = ref('');
const success = ref('');

// Validation errors
const usernameError = ref('');
const emailError = ref('');
const confirmPasswordError = ref('');

// Password validation
const passwordChecks = reactive({
  length: false,
  uppercase: false,
  number: false
});

// Emit for parent component
const emit = defineEmits(['toggle-mode']);

// Toggle between login and register
const toggleMode = () => {
  emit('toggle-mode');
};

// Form validation
const isFormValid = computed(() => {
  return form.name && 
         form.username && 
         form.email && 
         form.password && 
         form.confirmPassword && 
         form.acceptTerms &&
         !usernameError.value &&
         !emailError.value &&
         !confirmPasswordError.value &&
         passwordChecks.length &&
         passwordChecks.uppercase &&
         passwordChecks.number;
});

// Validation functions
const validateUsername = () => {
  if (form.username.length < 3) {
    usernameError.value = 'Kullanıcı adı en az 3 karakter olmalıdır';
  } else if (!/^[a-zA-Z0-9._]+$/.test(form.username)) {
    usernameError.value = 'Kullanıcı adı sadece harf, rakam, nokta ve alt çizgi içerebilir';
  } else {
    usernameError.value = '';
  }
};

const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
    emailError.value = 'Geçerli bir email adresi girin';
  } else {
    emailError.value = '';
  }
};

const validatePassword = () => {
  passwordChecks.length = form.password.length >= 6;
  passwordChecks.uppercase = /[A-Z]/.test(form.password);
  passwordChecks.number = /[0-9]/.test(form.password);
};

const validateConfirmPassword = () => {
  if (form.password !== form.confirmPassword) {
    confirmPasswordError.value = 'Şifreler eşleşmiyor';
  } else {
    confirmPasswordError.value = '';
  }
};

// Handle register
const handleRegister = async () => {
  loading.value = true;
  error.value = '';
  success.value = '';
  
  try {
    const response = await authApi.register({
      name: form.name,
      username: form.username,
      email: form.email,
      phone: form.phone,
      password: form.password
    });
    
    if (response.success) {
      success.value = response.message;
      
      // Redirect to home page after successful registration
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
</script>