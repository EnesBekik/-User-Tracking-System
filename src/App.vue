<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Auth sayfası için farklı layout -->
    <div v-if="isAuthPage" class="min-h-screen">
      <router-view />
    </div>
    
    <!-- Normal sayfalar - her sayfa kendi layout'ını yönetir -->
    <div v-else class="min-h-screen">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authApi } from './services/authApi.js'

const route = useRoute()
const router = useRouter()

// Auth sayfası kontrolü
const isAuthPage = computed(() => {
  return route.name === 'Auth'
})

// App başlatıldığında authentication kontrolü
onMounted(() => {
  // Eğer kullanıcı giriş yapmamışsa ve auth sayfasında değilse
  if (!authApi.isAuthenticated() && route.name !== 'Auth') {
    router.push('/auth')
  }
  
  // Eğer kullanıcı giriş yapmışsa ve auth sayfasındaysa
  if (authApi.isAuthenticated() && route.name === 'Auth') {
    router.push('/')
  }
})
</script>