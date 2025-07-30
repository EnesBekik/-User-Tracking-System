<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Ana İçerik - Sidebar genişliği kadar sola margin (180px) -->
    <main class="ml-[180px] min-h-screen overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>