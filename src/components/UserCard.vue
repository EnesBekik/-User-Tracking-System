<template>
  <div
    @click="$emit('click', user.id)"
    class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer min-w-0"
  >
    <!-- Kullanıcı Bilgileri -->
    <div class="flex items-start gap-4 mb-6">
      <!-- Avatar -->
      <img
        :src="getUserAvatar(user.id)"
        :alt="`${user.name} Avatar`"
        class="w-12 h-12 rounded-full object-cover flex-shrink-0"
      />
      
      <!-- İsim ve İletişim -->
      <div class="flex-1 min-w-0">
        <h3 class="text-lg font-semibold text-gray-900 truncate">{{ user.name }}</h3>
        <div class="flex items-center gap-2 mb-1">
          <EmailIcon class="h-4 w-4 text-gray-400 flex-shrink-0" />
          <p class="text-sm text-gray-600 truncate">{{ user.email }}</p>
        </div>
        <div class="flex items-center gap-2">
          <PhoneIcon class="h-4 w-4 text-gray-400 flex-shrink-0" />
          <p class="text-sm text-gray-600 truncate">{{ user.phone }}</p>
        </div>
      </div>
    </div>

    <!-- Detay Bilgileri -->
    <div class="space-y-4">
      <!-- Lokasyon -->
      <div class="flex items-start gap-3">
        <LocationIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900">Location</p>
          <p class="text-sm text-gray-600 break-words">{{ user.address.street }}, {{ user.address.suite }}</p>
          <p class="text-sm text-gray-600 break-words">{{ user.address.city }} / {{ user.address.zipcode }}</p>
        </div>
      </div>

      <!-- Şirket -->
      <div class="flex items-start gap-3">
        <BuildingIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900">Company</p>
          <p class="text-sm text-gray-600 break-words">{{ user.company.name }}</p>
          <p class="text-sm text-gray-600 break-words" v-if="user.company.catchPhrase">{{ user.company.catchPhrase }}</p>
        </div>
      </div>

      <!-- Website -->
      <div class="flex items-start gap-3">
        <WebsiteIcon class="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900">Website</p>
          <p class="text-sm text-gray-600 break-words">{{ user.website }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Phone Icon - Yüklediğiniz tasarımda telefon ikonu
const PhoneIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      <path d="M12 2c5.52 0 10 4.48 10 10 0 .55-.45 1-1 1s-1-.45-1-1c0-4.41-3.59-8-8-8s-8 3.59-8 8c0 .55-.45 1-1 1s-1-.45-1-1c0-5.52 4.48-10 10-10z"/>
      <circle cx="12" cy="12" r="2" fill="white"/>
    </svg>
  `
}

// Email Icon - Modern email ikonu
const EmailIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6" fill="none" stroke="white" stroke-width="2"/>
      <path d="M22 6l-10 7L2 6v12h20V6z" fill="white" opacity="0.3"/>
    </svg>
  `
}

// Location Icon - Yüklediğiniz pin tasarımı
const LocationIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
      <path d="M12 2C8.134 2 5 5.134 5 9c0 6.5 7 13 7 13s7-6.5 7-13c0-3.866-3.134-7-7-7z"/>
      <path d="M12 6.5c1.38 0 2.5 1.12 2.5 2.5S13.38 11.5 12 11.5 9.5 10.38 9.5 9s1.12-2.5 2.5-2.5z" fill="white"/>
      <path d="M9.5 15.5c0-.83.67-1.5 1.5-1.5h2c.83 0 1.5.67 1.5 1.5v1c0 .83-.67 1.5-1.5 1.5h-2c-.83 0-1.5-.67-1.5-1.5v-1z" fill="white"/>
    </svg>
  `
}

// Building Icon - Yüklediğiniz bina tasarımı
const BuildingIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
      <path d="M7 2h6v7h4v13H3V9h4V2z"/>
      <rect x="7" y="4" width="2" height="2" fill="white"/>
      <rect x="9" y="4" width="2" height="2" fill="white"/>
      <rect x="7" y="7" width="2" height="2" fill="white"/>
      <rect x="9" y="7" width="2" height="2" fill="white"/>
      <rect x="7" y="11" width="2" height="2" fill="white"/>
      <rect x="9" y="11" width="2" height="2" fill="white"/>
      <rect x="15" y="11" width="2" height="2" fill="white"/>
      <rect x="15" y="14" width="2" height="2" fill="white"/>
      <rect x="7" y="14" width="2" height="2" fill="white"/>
      <rect x="9" y="14" width="2" height="2" fill="white"/>
    </svg>
  `
}

// Website Icon - Yüklediğiniz globe tasarımı
const WebsiteIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" fill="white" opacity="0.2"/>
      <path d="M8 12h8M12 2v20" stroke="white" stroke-width="2" fill="none"/>
      <path d="M12 2c2.5 3 2.5 7 0 10s-2.5 7 2.5 10" stroke="white" stroke-width="1.5" fill="none"/>
      <path d="M12 2c-2.5 3-2.5 7 0 10s2.5 7-2.5 10" stroke="white" stroke-width="1.5" fill="none"/>
      <path d="M6.5 8.5l11 7M6.5 15.5l11-7" stroke="white" stroke-width="1" fill="none"/>
    </svg>
  `
}

// Props
defineProps({
  user: {
    type: Object,
    required: true,
    validator: (user) => {
      return user && user.id && user.name && user.email && user.address && user.company
    }
  }
})

// Emits
defineEmits(['click'])

// Helper function for avatar
const getUserAvatar = (userId) => {
  return `https://randomuser.me/api/portraits/men/${userId}.jpg`
}
</script>

<style scoped>
/* UserCard specific hover effects */
.cursor-pointer:hover {
  transform: translateY(-1px);
}

.cursor-pointer:active {
  transform: translateY(0);
}
</style>