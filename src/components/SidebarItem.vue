<template>
  <aside class="w-[250px] h-full fixed top-0 left-0 bg-white border-r flex flex-col justify-between shadow z-50 select-none">
    <!-- Üst Menü -->
    <div class="pt-6">
      <!-- Users Menü Elemanı -->
      <div
        @click="$emit('select', 'users')"
        class="flex items-center gap-2 px-5 py-3 cursor-pointer transition-all"
        :class="tab === 'users' ? 'bg-purple-100 text-purple-700 font-semibold border-l-4 border-purple-700' : 'text-gray-600 hover:bg-gray-100'"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M16 7a4 4 0 11-8 0 4 4 0 018 0zM23 7a4 4 0 10-8 0 4 4 0 008 0z" />
        </svg>
        <span class="text-sm">Users</span>
      </div>
    </div>

    <!-- Alt Logo -->
    <div class="p-4 border-t">
      <div class="flex items-center gap-2">
        <img src="https://n2mobil.com.tr/wp-content/uploads/2021/03/N2LOGO-300x300.png" class="w-6 h-6 rounded-full" />
        <span class="text-sm font-bold text-gray-700">N2Mobil</span>
      </div>
    </div>
  </aside>
</template>

<script setup>
defineProps(['tab']);
</script>
