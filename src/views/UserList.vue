<template>
  <div class="h-screen w-full overflow-hidden m-0 p-0">
    <!-- Sidebar -->
    <Sidebar 
      :sidebarOpen="sidebarOpen" 
      :showUserProfile="false" 
    />

    <!-- Mobile Overlay -->
    <div v-if="sidebarOpen" 
         @click="sidebarOpen = false"
         class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"></div>

    <!-- Main Content -->
    <main class="ml-[180px] h-screen flex flex-col bg-gray-50">
      <!-- Navbar -->
      <nav class="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-30">
        <div class="flex items-center justify-between">
          <!-- Page Title -->
          <div>
            <h1 class="text-2xl font-semibold text-gray-900">All users</h1>
          </div>
          
          <!-- User Menu -->
          <div class="relative">
            <div 
              @click="toggleUserMenu"
              class="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
            >
              <img 
                :src="currentUserPhoto" 
                :alt="currentUser.name"
                class="w-10 h-10 rounded-full object-cover border-2 border-purple-200"
              />
              <div class="flex flex-col">
                <span class="text-sm font-medium text-gray-900">{{ currentUser.name }}</span>
                <span class="text-xs text-gray-500">{{ currentUser.email }}</span>
              </div>
              <!-- Arrow -->
              <svg 
                class="w-4 h-4 text-gray-400 transition-transform"
                :class="{ 'rotate-180': showUserMenu }"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <!-- Dropdown -->
            <div 
              v-if="showUserMenu"
              class="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
            >
              <div class="px-4 py-2 border-b border-gray-100">
                <p class="text-sm font-medium text-gray-900">{{ currentUser.name }}</p>
                <p class="text-xs text-gray-500">{{ currentUser.email }}</p>
              </div>
              
              <router-link 
                to="/profile"
                @click="showUserMenu = false"
                class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <svg class="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profil
              </router-link>
              
              <button 
                @click="logout"
                class="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <svg class="w-4 h-4 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Content Area -->
      <div class="flex-1 overflow-y-auto">
        <div class="p-4 w-full">
          <!-- Mobile Menu Button -->
          <div class="lg:hidden mb-4">
            <button @click="sidebarOpen = !sidebarOpen" 
                    class="p-2 text-purple-700 hover:text-purple-900 focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <!-- User Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <UserCard
              v-for="user in users"
              :key="user.id"
              :user="user"
              @click="goToDetail"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import Sidebar from '../components/Sidebar.vue'
import UserCard from '../components/UserCard.vue'
import { authApi } from '../services/authApi.js'
import { userApi } from '../services/userApi.js'

const users = ref([])
const router = useRouter()
const sidebarOpen = ref(false)
const showUserMenu = ref(false)
const currentUser = ref({})
const currentUserPhoto = ref('')

const fetchUsers = async () => {
  try {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users')
    users.value = res.data
  } catch (err) {
    console.error('Kullanıcılar çekilemedi:', err)
  }
}

const loadCurrentUser = async () => {
  try {
    const user = authApi.getCurrentUser()
    if (user) {
      currentUser.value = user
      currentUserPhoto.value = userApi.getUserPhoto(user.id)
    }
  } catch (err) {
    console.error('Current user yüklenemedi:', err)
  }
}

const goToDetail = (id) => {
  router.push({ name: 'UserDetail', params: { id } })
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const logout = () => {
  if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
    authApi.logout()
    router.push('/auth')
  }
}

const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  fetchUsers()
  loadCurrentUser()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>