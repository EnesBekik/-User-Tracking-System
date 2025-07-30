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
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  posts: {
    type: Array,
    required: true
  }
});

// Emits
const emit = defineEmits(['open-post-modal']);

const openPostModal = (post) => {
  emit('open-post-modal', post);
};
</script>