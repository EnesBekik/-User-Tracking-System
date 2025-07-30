<template>
  <aside class="w-[180px] h-full fixed top-0 left-0 bg-#c9cbd4 flex flex-col justify-between shadow z-50 select-none transition-transform duration-300 lg:translate-x-0" 
         :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'">
    
    <!-- Ana Sidebar İçeriği -->
    <div class="flex flex-col h-full">
      <!-- Global Navigation (sadece showUserProfile false ise göster) -->
      <nav v-if="!showUserProfile" class="p-4 border-b border-gray-200">
        <ul class="space-y-2">
          <li>
            <div class="group flex items-center gap-3 px-3 py-2 rounded-lg font-medium text-purple-700 bg-white relative cursor-pointer">
              <!-- Sol Mor Çubuk -->
              <span class="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"></span>
              
              <!-- İkon -->
              <svg xmlns="http://www.w3.org/2000/svg"
                   fill="none"
                   viewBox="0 0 24 24"
                   stroke-width="1.5"
                   stroke="currentColor"
                   class="w-5 h-5 text-purple-700">
                <path stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25v-1.5A2.25 2.25 0 016.75 16.5h10.5a2.25 2.25 0 012.25 2.25v1.5" />
              </svg>
              
              <!-- Yazı -->
              <span class="text-sm font-semibold text-purple-700">Users</span>
            </div>
          </li>
        </ul>
      </nav>

      <!-- User Profile Section (Sadece showUserProfile true ise görünür) -->
      <div v-if="showUserProfile && user" class="p-4 border-b border-gray-200">
        <div class="text-center">
          <img :src="userPhoto" class="w-12 h-12 rounded-full mx-auto mb-2 cursor-default" />
          <h2 class="text-sm font-semibold cursor-default truncate">{{ user.name }}</h2>
          <p class="text-xs text-gray-500 cursor-default truncate">{{ user.email }}</p>
        </div>
      </div>

      <!-- User Navigation (Sadece showUserProfile true ise görünür) -->
      <nav v-if="showUserProfile" class="flex-1 p-4 space-y-2">
        <!-- Todos -->
        <div 
          @click="$emit('tab-change', 'todos')"
          class="group flex items-center gap-3 px-3 py-2 rounded-lg font-medium cursor-pointer transition-colors relative"
          :class="activeTab === 'todos' ? 'text-purple-700 bg-white' : 'text-gray-700 hover:bg-white hover:text-purple-700'"
        >
          <!-- Sol Mor Çubuk (sadece aktif tab'ta) -->
          <span v-if="activeTab === 'todos'" class="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"></span>
          
          <div class="w-5 h-5 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" :class="activeTab === 'todos' ? 'text-purple-700' : 'text-gray-600 group-hover:text-purple-700'">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7 13l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="text-sm font-semibold">Todos</span>
        </div>

        <!-- Posts -->
        <div 
          @click="$emit('tab-change', 'posts')"
          class="group flex items-center gap-3 px-3 py-2 rounded-lg font-medium cursor-pointer transition-colors relative"
          :class="activeTab === 'posts' ? 'text-purple-700 bg-white' : 'text-gray-700 hover:bg-white hover:text-purple-700'"
        >
          <!-- Sol Mor Çubuk (sadece aktif tab'ta) -->
          <span v-if="activeTab === 'posts'" class="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"></span>
          
          <div class="w-5 h-5 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" :class="activeTab === 'posts' ? 'text-purple-700' : 'text-gray-600 group-hover:text-purple-700'">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 9h6M9 13h6M9 17h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="text-sm font-semibold">Posts</span>
        </div>

        <!-- Albums -->
        <div 
          @click="$emit('tab-change', 'albums')"
          class="group flex items-center gap-3 px-3 py-2 rounded-lg font-medium cursor-pointer transition-colors relative"
          :class="activeTab === 'albums' ? 'text-purple-700 bg-white' : 'text-gray-700 hover:bg-white hover:text-purple-700'"
        >
          <!-- Sol Mor Çubuk (sadece aktif tab'ta) -->
          <span v-if="activeTab === 'albums'" class="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"></span>
          
          <div class="w-5 h-5 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" :class="activeTab === 'albums' ? 'text-purple-700' : 'text-gray-600 group-hover:text-purple-700'">
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <span class="text-sm font-semibold">Albums</span>
        </div>
      </nav>

      <!-- Spacer for UserList mode -->
      <div v-if="!showUserProfile" class="flex-1"></div>
    </div>

    <!-- Alt Kısım - Company Info -->
    <div class="border-t border-gray-200 p-4">
            <img src="C:\Users\Enes Bekik\project_front\Ekran görüntüsü 2025-07-09 174711.png" alt="">
    </div>
  </aside>
</template>

<script setup>
// Props
const props = defineProps({
  sidebarOpen: {
    type: Boolean,
    default: false
  },
  showUserProfile: {
    type: Boolean,
    default: false
  },
  user: {
    type: Object,
    default: null
  },
  userPhoto: {
    type: String,
    default: ''
  },
  activeTab: {
    type: String,
    default: 'todos'
  }
})

// Emits
const emit = defineEmits(['tab-change'])
</script>