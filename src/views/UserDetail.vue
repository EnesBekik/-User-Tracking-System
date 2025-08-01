<template>
  <div class="h-screen w-full overflow-hidden m-0 p-0">
    <!-- Sidebar - Kullanıcı profili ile -->
    <Sidebar 
      :sidebarOpen="sidebarOpen" 
      :showUserProfile="true"
      :user="user"
      :userPhoto="userPhoto"
      :activeTab="tab"
      @tab-change="handleTabChange"
    />

    <!-- Overlay for mobile -->
    <div v-if="sidebarOpen" 
         @click="sidebarOpen = false"
         class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"></div>

    <!-- Content - Sidebar genişliği kadar margin ver -->
    <main class="ml-[180px] h-screen flex flex-col bg-gray-50">
      <!-- Fixed Navbar -->
      <nav class="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-30">
        <div class="flex items-center justify-between">
          <!-- Left Side - Back Button & User Name -->
          <div class="flex items-center space-x-4">
            <button @click="$router.push('/')" class="text-sm font-semibold text-gray-700 flex items-center hover:text-purple-600 transition-colors">
              <span class="mr-2">←</span> Go Home
            </button>
            <div class="h-6 w-px bg-gray-300"></div>
            <h1 class="text-xl font-semibold text-gray-900">{{ user.name }}</h1>
          </div>
          
          <!-- Right Side - Current User Info -->
          <div class="flex items-center space-x-3">
            <img 
              :src="currentUserPhoto" 
              :alt="currentUser.name"
              class="w-10 h-10 rounded-full object-cover border-2 border-purple-200"
            />
            <div class="flex flex-col">
              <span class="text-sm font-medium text-gray-900">{{ currentUser.name }}</span>
              <span class="text-xs text-gray-500">{{ currentUser.email }}</span>
            </div>
          </div>
        </div>
      </nav>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto">
        <div class="p-4 w-full overflow-x-hidden box-border">
          <!-- Mobile menu button -->
          <div class="lg:hidden mb-4">
            <button @click="sidebarOpen = !sidebarOpen" 
                    class="p-2 text-purple-700 hover:text-purple-900 focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-700"></div>
          </div>

          <!-- Error State -->
          <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <strong class="font-bold">Hata!</strong>
            <span class="block sm:inline"> {{ error }}</span>
          </div>

          <!-- Content -->
          <div v-else>
            <!-- TODOS COMPONENT -->
            <TodosList 
              v-if="tab === 'todos'" 
              :todos="todos"
              :userId="userId"
              @update-todo="updateTodoStatus"
            />

            <!-- POSTS COMPONENT -->
            <PostsList 
              v-if="tab === 'posts'" 
              :posts="posts"
            />

            <!-- ALBUMS COMPONENT -->
            <AlbumsList 
              v-if="tab === 'albums'" 
              :albums="albums"
              :userId="userId"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Sidebar from '../components/Sidebar.vue';
import TodosList from '../components/TodosList.vue';
import PostsList from '../components/PostsList.vue';
import AlbumsList from '../components/AlbumsList.vue';

// API imports
import { userApi } from '../services/userApi.js';
import { todosApi } from '../services/todosApi.js';
import { postsApi } from '../services/postsApi.js';
import { albumsApi } from '../services/albumsApi.js';
import { authApi } from '../services/authApi.js';

const route = useRoute();
const router = useRouter();
const userId = route.params.id;

// Tab state'ini URL'den veya localStorage'dan al
const getInitialTab = () => {
  // Önce URL'deki query parameter'a bak
  if (route.query.tab && ['todos', 'posts', 'albums'].includes(route.query.tab)) {
    return route.query.tab;
  }
  
  // Eğer URL'de yoksa localStorage'a bak
  const savedTab = localStorage.getItem(`user-${userId}-active-tab`);
  if (savedTab && ['todos', 'posts', 'albums'].includes(savedTab)) {
    return savedTab;
  }
  
  // Varsayılan olarak todos
  return 'todos';
};

const tab = ref(getInitialTab());
const sidebarOpen = ref(false);
const loading = ref(false);
const error = ref(null);

const user = ref({});
const todos = ref([]);
const posts = ref([]);
const albums = ref([]);
const userPhoto = ref('');

// Current user info for navbar
const currentUser = ref({});
const currentUserPhoto = ref('');

// Tab değişimi için handler
const handleTabChange = (newTab) => {
  tab.value = newTab;
  sidebarOpen.value = false;
  
  // Tab değişikliğini URL'ye yansıt
  router.push({ 
    name: route.name, 
    params: route.params, 
    query: { tab: newTab } 
  });
  
  // localStorage'a da kaydet
  localStorage.setItem(`user-${userId}-active-tab`, newTab);
};

// Tab değişikliklerini izle ve URL'yi güncelle
watch(tab, (newTab) => {
  // Eğer URL'deki tab ile mevcut tab farklıysa URL'yi güncelle
  if (route.query.tab !== newTab) {
    router.replace({ 
      name: route.name, 
      params: route.params, 
      query: { tab: newTab } 
    });
  }
  
  // localStorage'a kaydet
  localStorage.setItem(`user-${userId}-active-tab`, newTab);
});

// Todo status management
const updateTodoStatus = async (todoId, isCompleted) => {
  try {
    // Local state'i güncelle
    const todoIndex = todos.value.findIndex(todo => todo.id === todoId);
    if (todoIndex !== -1) {
      todos.value[todoIndex].completed = isCompleted;
    }
    
    // API'ye de gönder (opsiyonel)
    await todosApi.updateTodo(todoId, { completed: isCompleted });
  } catch (err) {
    console.error('Error updating todo:', err);
    // Hata durumunda eski duruma geri döndür
    const todoIndex = todos.value.findIndex(todo => todo.id === todoId);
    if (todoIndex !== -1) {
      todos.value[todoIndex].completed = !isCompleted;
    }
  }
};

// Veri yükleme fonksiyonları
const loadCurrentUser = async () => {
  try {
    const authUser = authApi.getCurrentUser();
    if (authUser) {
      currentUser.value = authUser;
      currentUserPhoto.value = userApi.getUserPhoto(authUser.id);
    }
  } catch (err) {
    console.error('Current user yüklenemedi:', err);
  }
};

const loadUserData = async () => {
  try {
    user.value = await userApi.getUserById(userId);
    userPhoto.value = userApi.getUserPhoto(userId);
  } catch (err) {
    console.error('Error loading user data:', err);
    throw new Error('Kullanıcı bilgileri yüklenemedi.');
  }
};

const loadTodos = async () => {
  try {
    todos.value = await todosApi.getTodosByUserId(userId);
  } catch (err) {
    console.error('Error loading todos:', err);
    throw new Error('Görevler yüklenemedi.');
  }
};

const loadPosts = async () => {
  try {
    posts.value = await postsApi.getPostsByUserId(userId);
  } catch (err) {
    console.error('Error loading posts:', err);
    throw new Error('Gönderiler yüklenemedi.');
  }
};

const loadAlbums = async () => {
  try {
    albums.value = await albumsApi.getAlbumsByUserId(userId);
  } catch (err) {
    console.error('Error loading albums:', err);
    throw new Error('Albümler yüklenemedi.');
  }
};

// Ana veri yükleme fonksiyonu
const loadAllData = async () => {
  loading.value = true;
  error.value = null;
  
  try {
    // İlk yüklemede URL'yi doğru tab ile güncelle
    if (!route.query.tab || route.query.tab !== tab.value) {
      router.replace({ 
        name: route.name, 
        params: route.params, 
        query: { tab: tab.value } 
      });
    }
    
    // Paralel olarak tüm verileri yükle
    await Promise.all([
      loadCurrentUser(),
      loadUserData(),
      loadTodos(),
      loadPosts(),
      loadAlbums()
    ]);
    
  } catch (err) {
    error.value = err.message || 'Veriler yüklenirken hata oluştu.';
  } finally {
    loading.value = false;
  }
};

// Component mount olduğunda veri yükle
onMounted(() => {
  loadAllData();
});
</script>

<style scoped>
/* UserDetail specific styles */
</style>