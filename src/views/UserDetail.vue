<template>
  <div class="h-screen w-full overflow-hidden flex m-0 p-0">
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

    <!-- MODAL -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div class="bg-white w-full max-w-4xl rounded-lg p-4 md:p-6 shadow-xl relative flex flex-col lg:flex-row gap-4 md:gap-6 max-h-[90vh] overflow-y-auto">
        
        <!-- Kapatma Butonu -->
        <button @click="closeModal" class="absolute top-2 right-2 md:top-4 md:right-4 text-gray-500 hover:text-black text-xl font-bold">
          ×
        </button>

        <!-- Post İçeriği -->
        <div class="w-full lg:w-1/2 lg:pr-2">
          <h2 class="text-base md:text-lg font-bold mb-2 md:mb-4 pr-8">{{ selectedPost?.title }}</h2>
          <p class="text-sm text-gray-700 whitespace-pre-line">
            {{ selectedPost?.body }}
          </p>
        </div>

        <!-- Yorumlar -->
        <div class="w-full lg:w-1/2 lg:pl-2 lg:border-l pt-4 lg:pt-0">
          <h3 class="text-sm md:text-md font-semibold mb-2 md:mb-4">Comments</h3>
          <div class="space-y-3 md:space-y-4">
            <div v-for="comment in selectedComments" :key="comment.id" class="flex items-start gap-2">
              <img :src="comment.avatar" class="w-6 h-6 md:w-8 md:h-8 rounded-full cursor-default select-none flex-shrink-0" />
              <div class="min-w-0 flex-1">
                <p class="text-xs md:text-sm font-semibold truncate">{{ comment.name }}</p>
                <p class="text-xs text-gray-600 break-words">{{ comment.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Content - Flexbox ile tam genişlik -->
    <main class="flex-1 h-screen overflow-y-auto bg-gray-50">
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

        <button @click="$router.push('/')" class="mb-4 text-sm font-semibold text-gray-700 flex items-center hover:text-purple-600 transition-colors">
          <span class="mr-2">←</span> Go Home
        </button>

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
            @open-post-modal="openPostModal"
          />

          <!-- ALBUMS COMPONENT -->
          <AlbumsList 
            v-if="tab === 'albums'" 
            :albums="albums"
            :userId="userId"
          />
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

// Modal işlemleri
const showModal = ref(false);
const selectedPost = ref(null);
const selectedComments = ref([]);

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

// Post modal işlemleri
const openPostModal = async (post) => {
  try {
    selectedPost.value = post;
    showModal.value = true;
    sidebarOpen.value = false;
    
    selectedComments.value = await postsApi.getCommentsByPostId(post.id);
  } catch (err) {
    console.error('Error loading comments:', err);
    error.value = 'Yorumlar yüklenirken hata oluştu.';
  }
};

const closeModal = () => {
  showModal.value = false;
  selectedPost.value = null;
  selectedComments.value = [];
};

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