<template>
  <div class="h-screen w-full overflow-hidden flex m-0 p-0">

    <!-- Sidebar - Sadece "Users" yazısı ile -->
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

        <!-- Sayfa Başlığı -->
        <div class="mb-8">
          <h1 class="text-2xl font-semibold text-gray-900 mb-2">All users</h1>
        </div>

        <!-- Kullanıcı Kartları -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <UserCard
            v-for="user in users"
            :key="user.id"
            :user="user"
            @click="goToDetail"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import Sidebar from '../components/Sidebar.vue'
import UserCard from '../components/UserCard.vue'

const users = ref([])
const router = useRouter()
const sidebarOpen = ref(false)

const fetchUsers = async () => {
  try {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users')
    users.value = res.data
  } catch (err) {
    console.error('Kullanıcılar çekilemedi:', err)
  }
}

const goToDetail = (id) => {
  router.push({ name: 'UserDetail', params: { id } })
}

onMounted(fetchUsers)
</script>

<style scoped>
/* UserList specific styles */
</style>