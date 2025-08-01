<template>
  <div class="h-screen w-full overflow-hidden flex m-0 p-0">
    <!-- Sidebar - Users navigation ile -->
    <Sidebar 
      :sidebarOpen="sidebarOpen" 
      :showUserProfile="false" 
    />

    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen" 
         @click="sidebarOpen = false"
         class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"></div>

    <!-- Content -->
    <main class="flex-1 h-screen overflow-y-auto bg-gray-50">
      <div class="p-6 max-w-4xl mx-auto">
        <!-- Mobile menu button -->
        <div class="lg:hidden mb-4">
          <button @click="sidebarOpen = !sidebarOpen" 
                  class="p-2 text-purple-700 hover:text-purple-900 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-gray-900">Profil</h1>
          <p class="text-gray-600">Hesap bilgilerinizi görüntüleyin ve yönetin</p>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="flex justify-center items-center h-64">
          <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-700"></div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          <strong class="font-bold">Hata!</strong>
          <span class="block sm:inline"> {{ error }}</span>
        </div>

        <!-- Profile Content -->
        <div v-else class="space-y-6">
          <!-- Profile Card -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <div class="flex items-center space-x-4 mb-6">
              <img 
                :src="userPhoto" 
                :alt="user.name"
                class="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 class="text-xl font-semibold text-gray-900">{{ user.name }}</h2>
                <p class="text-gray-600">@{{ user.username }}</p>
                <p class="text-sm text-gray-500">{{ user.email }}</p>
              </div>
            </div>

            <!-- User Info Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Basic Info -->
              <div class="space-y-4">
                <h3 class="text-lg font-medium text-gray-900 border-b pb-2">Temel Bilgiler</h3>
                
                <div class="space-y-3">
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Ad Soyad</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.name }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Kullanıcı Adı</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.username }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Email</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.email }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Telefon</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.phone || 'Belirtilmemiş' }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Website</label>
                    <p class="mt-1 text-sm text-gray-900">
                      <a v-if="user.website" :href="`http://${user.website}`" target="_blank" class="text-purple-600 hover:underline">
                        {{ user.website }}
                      </a>
                      <span v-else>Belirtilmemiş</span>
                    </p>
                  </div>
                </div>
              </div>

              <!-- Address Info -->
              <div class="space-y-4">
                <h3 class="text-lg font-medium text-gray-900 border-b pb-2">Adres Bilgileri</h3>
                
                <div class="space-y-3" v-if="user.address">
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Sokak</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.address.street || 'Belirtilmemiş' }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Apartman/Daire</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.address.suite || 'Belirtilmemiş' }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Şehir</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.address.city || 'Belirtilmemiş' }}</p>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Posta Kodu</label>
                    <p class="mt-1 text-sm text-gray-900">{{ user.address.zipcode || 'Belirtilmemiş' }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Company Info -->
            <div v-if="user.company" class="mt-6 pt-6 border-t">
              <h3 class="text-lg font-medium text-gray-900 mb-4">Şirket Bilgileri</h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Şirket Adı</label>
                  <p class="mt-1 text-sm text-gray-900">{{ user.company.name || 'Belirtilmemiş' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Slogan</label>
                  <p class="mt-1 text-sm text-gray-900">{{ user.company.catchPhrase || 'Belirtilmemiş' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">İş Alanı</label>
                  <p class="mt-1 text-sm text-gray-900">{{ user.company.bs || 'Belirtilmemiş' }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Hesap İşlemleri</h3>
            <div class="flex flex-wrap gap-3">
              <button 
                @click="editProfile"
                class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
              >
                Profili Düzenle
              </button>
              <button 
                @click="changePassword"
                class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Şifre Değiştir
              </button>
              <button 
                @click="logout"
                class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              >
                Çıkış Yap
              </button>
            </div>
          </div>

          <!-- Statistics -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-lg shadow-sm p-6 text-center">
              <div class="text-2xl font-bold text-purple-600">{{ userStats.todos || 0 }}</div>
              <div class="text-sm text-gray-600">Toplam Görev</div>
            </div>
            <div class="bg-white rounded-lg shadow-sm p-6 text-center">
              <div class="text-2xl font-bold text-green-600">{{ userStats.posts || 0 }}</div>
              <div class="text-sm text-gray-600">Toplam Gönderi</div>
            </div>
            <div class="bg-white rounded-lg shadow-sm p-6 text-center">
              <div class="text-2xl font-bold text-blue-600">{{ userStats.albums || 0 }}</div>
              <div class="text-sm text-gray-600">Toplam Albüm</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '../services/authApi.js'
import { userApi } from '../services/userApi.js'
import { todosApi } from '../services/todosApi.js'
import { postsApi } from '../services/postsApi.js'
import { albumsApi } from '../services/albumsApi.js'
import Sidebar from '../components/Sidebar.vue'

const router = useRouter()
const sidebarOpen = ref(false)

// Component state
const loading = ref(true)
const error = ref('')
const user = ref({})
const userPhoto = ref('')
const userStats = ref({
  todos: 0,
  posts: 0,
  albums: 0
})

// Load user data
const loadUserData = async () => {
  try {
    loading.value = true
    error.value = ''
    
    // Get current user from auth
    const currentUser = authApi.getCurrentUser()
    if (!currentUser) {
      throw new Error('Kullanıcı bilgisi bulunamadı')
    }
    
    // Load fresh user data
    user.value = await userApi.getUserById(currentUser.id)
    userPhoto.value = userApi.getUserPhoto(currentUser.id)
    
    // Load user statistics
    const [todos, posts, albums] = await Promise.all([
      todosApi.getTodosByUserId(currentUser.id),
      postsApi.getPostsByUserId(currentUser.id),
      albumsApi.getAlbumsByUserId(currentUser.id)
    ])
    
    userStats.value = {
      todos: todos.length,
      posts: posts.length,
      albums: albums.length
    }
    
  } catch (err) {
    console.error('Error loading profile:', err)
    error.value = err.message || 'Profil bilgileri yüklenirken hata oluştu'
  } finally {
    loading.value = false
  }
}

// Actions
const editProfile = () => {
  // TODO: Edit profile modal veya sayfası
  alert('Profil düzenleme özelliği yakında eklenecek!')
}

const changePassword = () => {
  // TODO: Change password modal
  alert('Şifre değiştirme özelliği yakında eklenecek!')
}

const logout = () => {
  if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
    authApi.logout()
    router.push('/auth')
  }
}

// Load data on mount
onMounted(() => {
  loadUserData()
})
</script>