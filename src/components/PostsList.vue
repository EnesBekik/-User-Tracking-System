<template>
  <div class="w-full max-w-full">
    <h3 class="text-lg font-semibold mb-3">
      Posts
    </h3>
    <div class="space-y-3 max-w-full">
      <div
        v-for="post in posts"
        :key="post.id"
        class="bg-white rounded-lg shadow-sm p-4 max-w-full overflow-hidden"
      >
        <!-- Başlık -->
        <h4 class="text-base font-bold text-gray-800 mb-2 break-words overflow-wrap-anywhere">
          {{ post.title }}
        </h4>
        
        <!-- İçerik -->
        <p class="text-sm text-gray-600 mb-3 break-words overflow-wrap-anywhere">
          {{ post.body }}
        </p>

        <!-- See More Button -->
        <div class="flex justify-end">
          <button
            @click="openPostModal(post)"
            class="text-xs text-purple-600 font-medium flex items-center hover:underline px-2 py-1 border border-purple-200 rounded-md hover:bg-purple-50 transition-colors flex-shrink-0"
          >
            See More
            <svg
              class="w-3 h-3 ml-1 text-purple-600 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- POST MODAL -->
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
          
          <!-- Loading state for comments -->
          <div v-if="loadingComments" class="flex justify-center items-center h-32">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
          </div>
          
          <!-- Error state for comments -->
          <div v-else-if="commentsError" class="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded text-sm">
            {{ commentsError }}
          </div>
          
          <!-- Comments list with scroll -->
          <div v-else class="max-h-[400px] overflow-y-auto pr-2 space-y-3 md:space-y-4">
            <div v-for="comment in selectedComments" :key="comment.id" class="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
              <img :src="comment.avatar" class="w-8 h-8 md:w-10 md:h-10 rounded-full cursor-default select-none flex-shrink-0" />
              <div class="min-w-0 flex-1">
                <p class="text-sm md:text-base font-semibold truncate text-gray-800">{{ comment.name }}</p>
                <p class="text-xs md:text-sm text-gray-500 mb-1">{{ comment.email }}</p>
                <p class="text-sm text-gray-700 break-words leading-relaxed">{{ comment.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { postsApi } from '../services/postsApi.js';

// Props
const props = defineProps({
  posts: {
    type: Array,
    required: true
  }
});

// Modal state
const showModal = ref(false);
const selectedPost = ref(null);
const selectedComments = ref([]);
const loadingComments = ref(false);
const commentsError = ref(null);

// Modal işlemleri
const openPostModal = async (post) => {
  try {
    selectedPost.value = post;
    showModal.value = true;
    loadingComments.value = true;
    commentsError.value = null;
    selectedComments.value = [];
    
    // Yorumları yükle
    selectedComments.value = await postsApi.getCommentsByPostId(post.id);
  } catch (error) {
    console.error('Error loading comments:', error);
    commentsError.value = 'Yorumlar yüklenirken bir hata oluştu.';
  } finally {
    loadingComments.value = false;
  }
};

const closeModal = () => {
  showModal.value = false;
  selectedPost.value = null;
  selectedComments.value = [];
  loadingComments.value = false;
  commentsError.value = null;
};

// ESC tuşu ile modal'ı kapatma
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showModal.value) {
    closeModal();
  }
};

// Component mount/unmount olduğunda event listener ekle/kaldır
import { onMounted, onUnmounted } from 'vue';

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});
</script>