<template>
  <div class="w-full">
    <!-- ALBUMS - Ana Liste -->
    <div v-if="!creatingAlbum && albumStep === 'list'">
      <h3 class="text-lg font-semibold mb-3 flex items-center gap-3">
        Albums
      </h3>

      <!-- Albüm kutuları -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
        <div
          v-for="album in albums"
          :key="album.id"
          @click="openAlbum(album)"
          class="bg-white p-3 rounded-lg shadow hover:shadow-md transition w-full min-w-0 cursor-pointer"
        >
          <!-- Albüm görselleri -->
          <div class="grid grid-cols-2 grid-rows-2 gap-1 mb-2 w-full">
            <img
              v-for="n in 4"
              :key="n"
              :src="getRandomImage()"
              class="w-full h-16 object-cover rounded cursor-default select-none"
            />
          </div>

          <!-- Albüm açıklaması -->
          <p class="text-xs text-gray-700 truncate w-full">
            {{ album.title || 'Açıklama girilmedi...' }}
          </p>
        </div>
      </div>

      <!-- Sağ altta + butonu -->
      <button
        @click="creatingAlbum = true"
        class="fixed bottom-6 right-6 w-12 h-12 bg-purple-700 text-white border border-purple-700 rounded-full flex items-center justify-center text-2xl hover:bg-purple-800 transition shadow-lg"
      >
        +
      </button>
    </div>

    <!-- ALBÜM DETAYI - API'den gelen albüm içeriği -->
    <div v-if="albumStep === 'albumDetail'">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
        <h2 class="text-xl font-bold text-purple-700">{{ selectedAlbum?.title }}</h2>
        <button @click="albumStep = 'list'" class="text-purple-700 hover:underline text-base">← Geri</button>
      </div>

      <!-- Loading durumu -->
      <div v-if="loadingPhotos" class="text-center py-8">
        <p class="text-gray-600">Fotoğraflar yükleniyor...</p>
      </div>

      <!-- Eğer hiç fotoğraf yoksa -->
      <div v-else-if="albumPhotos.length === 0 && userAddedImages.length === 0" class="text-center py-8">
        <p class="text-gray-600">Bu albümde henüz fotoğraf yok.</p>
        <p class="text-sm text-gray-500 mt-2">+ butonuna tıklayarak fotoğraf ekleyebilirsiniz.</p>
      </div>

      <!-- Fotoğraflar -->
      <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <!-- API'den gelen fotoğraflar -->
        <div
          v-for="photo in albumPhotos"
          :key="`api-${photo.id}`"
          class="w-full h-40 rounded-lg overflow-hidden border border-gray-200 shadow hover:shadow-md transition-shadow"
        >
          <img 
            :src="photo.thumbnailUrl" 
            :alt="photo.title" 
            class="w-full h-full object-cover"
            @error="handleImageError($event, photo)"
          />
        </div>

        <!-- Kullanıcının eklediği fotoğraflar -->
        <div
          v-for="(image, index) in userAddedImages"
          :key="`user-${index}`"
          class="w-full h-40 rounded-lg overflow-hidden border border-purple-300 shadow relative hover:shadow-md transition-shadow"
        >
          <img :src="image" alt="User Added" class="w-full h-full object-cover" />
          <!-- Kullanıcı eklediği fotoğrafları belirtmek için küçük bir işaret -->
          <div class="absolute top-2 right-2 bg-purple-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            +
          </div>
        </div>
      </div>

      <!-- + Butonu - kullanıcı fotoğraf eklemek için -->
      <button
        @click="fileInput.click()"
        class="fixed bottom-8 right-8 w-14 h-14 bg-white text-purple-700 border-2 border-purple-700 rounded-full text-3xl flex items-center justify-center hover:bg-purple-100 shadow-lg"
      >
        +
      </button>

      <!-- input (gizli) -->
      <input
        ref="fileInput"
        type="file"
        class="hidden"
        accept="image/*"
        multiple
        @change="handleAlbumPhotoUpload"
      />
    </div>

    <!-- YENİ ALBÜM OLUŞTURMA EKRANI -->
    <div v-if="creatingAlbum" class="relative">
      <!-- Geri Butonu -->
      <button
        @click="creatingAlbum = false"
        class="mb-4 text-purple-600 hover:underline font-medium text-sm"
      >
        ← Geri
      </button>

      <h3 class="text-xl font-semibold mb-4">Yeni Albüm Oluştur</h3>

      <!-- Yüklenen fotoğraflar -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
        <div
          v-for="(img, index) in uploadedImages"
          :key="index"
          class="bg-gray-100 rounded overflow-hidden"
        >
          <img :src="img" class="w-full h-32 object-cover cursor-default select-none" />
        </div>
      </div>

      <!-- Fotoğraf yükleme butonu (artı) -->
      <input
        type="file"
        multiple
        ref="createFileInput"
        @change="handleFileChange"
        class="hidden"
        accept="image/*"
      />

      <button
        @click="$refs.createFileInput.click()"
        class="fixed bottom-6 right-6 w-12 h-12 bg-purple-700 text-white rounded-full flex items-center justify-center text-2xl hover:bg-purple-800 transition shadow-lg"
      >
        +
      </button>
    </div>

    <!-- AlbumStep: Kategoriler Listeleme -->
    <div v-if="albumStep === 'list' && !creatingAlbum">
      <h3 class="text-xl font-semibold mb-4">Albüm Kategorileri</h3>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="category in albumCategories"
          :key="category"
          class="bg-white p-4 rounded-lg shadow cursor-pointer hover:shadow-md transition"
          @click="openCategory(category)"
        >
          <div class="grid grid-cols-2 grid-rows-2 gap-1 mb-3">
            <img
              v-for="n in 4"
              :key="n"
              :src="getRandomImage()"
              class="w-full h-20 object-cover rounded"
            />
          </div>
          <p class="text-sm text-gray-700 truncate">{{ category }}</p>
        </div>
      </div>

      <!-- Sağ altta kategori oluşturma butonu -->
      <button
        @click="albumStep = 'createCategory'"
        class="fixed bottom-6 right-6 w-12 h-12 bg-purple-700 text-white rounded-full flex items-center justify-center text-2xl hover:bg-purple-800 transition shadow-lg"
      >
        +
      </button>
    </div>

    <!-- AlbumStep: Kategori oluşturma -->
    <div v-if="albumStep === 'createCategory'" class="p-4">
      <button @click="albumStep = 'list'" class="mb-4 text-purple-600 hover:underline text-sm">← Geri</button>
      <h3 class="text-lg font-semibold mb-4">Kategori Seç</h3>

      <div class="space-y-2 mb-6">
        <label
          v-for="cat in ['Spor', 'Sanat', 'Teknoloji', 'Doğa', 'Müzik']"
          :key="cat"
          class="flex items-center gap-2 text-base"
        >
          <input type="checkbox" :value="cat" v-model="selectedCategories" class="accent-purple-600" />
          {{ cat }}
        </label>
      </div>

      <button
        @click="createCategories"
        class="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800 transition text-base"
      >
        Oluştur
      </button>
    </div>

    <!-- Albüm Detayı (Fotoğraf Ekleme Ekranı) -->
    <div v-if="albumStep === 'categoryDetail'">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
        <h2 class="text-2xl font-bold text-purple-700">{{ selectedCategory }}</h2>
        <button @click="albumStep = 'list'" class="text-purple-700 hover:underline text-base md:mr-6">← Come Back</button>
      </div>

      <!-- Fotoğraflar -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="(image, index) in uploadedImages"
          :key="index"
          class="w-full h-40 rounded-lg overflow-hidden border border-gray-200 shadow"
        >
          <img :src="image" alt="Uploaded" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- + Butonu -->
      <button
        @click="$refs.categoryFileInput.click()"
        class="fixed bottom-8 right-8 w-14 h-14 bg-white text-purple-700 border-2 border-purple-700 rounded-full text-3xl flex items-center justify-center hover:bg-purple-100 shadow-lg"
      >
        +
      </button>

      <!-- input (gizli) -->
      <input
        ref="categoryFileInput"
        type="file"
        class="hidden"
        accept="image/*"
        @change="handleFileUpload"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

// Props
const props = defineProps({
  albums: {
    type: Array,
    required: true
  },
  userId: {
    type: [String, Number],
    required: true
  }
});

// Albüm işlemleri state'leri
const creatingAlbum = ref(false);
const albumStep = ref('list');
const selectedCategory = ref(null);
const selectedAlbum = ref(null);
const albumCategories = ref([]);
const selectedCategories = ref([]);
const uploadedImages = ref([]);
const albumPhotos = ref([]);
const userAddedImages = ref([]);
const loadingPhotos = ref(false);
const fileInput = ref(null);

// Emits
const emit = defineEmits(['album-action']);

const getRandomImage = () => {
  const randomId = Math.floor(Math.random() * 1000);
  return `https://picsum.photos/200/200?random=${randomId}`;
};

// Handle image loading errors
const handleImageError = (event, photo) => {
  // Fallback to a working placeholder
  event.target.src = `https://picsum.photos/150/150?random=${photo.id}`;
};

// Album'a tıklandığında içine gir
const openAlbum = async (album) => {
  selectedAlbum.value = album;
  albumStep.value = 'albumDetail';
  loadingPhotos.value = true;
  
  console.log('Album açılıyor:', album); // Debug
  
  try {
    // API'den albüm fotoğraflarını çek
    const response = await fetch(`https://jsonplaceholder.typicode.com/albums/${album.id}/photos`);
    console.log('API response status:', response.status); // Debug
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const photos = await response.json();
    console.log("API'den gelen fotoğraflar:", photos); // Debug
    console.log('Fotoğraf sayısı:', photos.length); // Debug
    
    albumPhotos.value = photos;
    
    // Kullanıcının bu albüme eklediği fotoğrafları yükle
    loadUserAddedImages(album.id);
  } catch (error) {
    console.error('Fotoğraflar yüklenirken hata:', error);
    albumPhotos.value = [];
    
    // Test için manuel fotoğraf ekleme
    albumPhotos.value = [
      {
        id: 1,
        title: 'Test Photo 1',
        url: 'https://picsum.photos/400/400?random=1',
        thumbnailUrl: 'https://picsum.photos/150/150?random=1'
      },
      {
        id: 2,
        title: 'Test Photo 2', 
        url: 'https://picsum.photos/400/400?random=2',
        thumbnailUrl: 'https://picsum.photos/150/150?random=2'
      }
    ];
    console.log('Test fotoğrafları eklendi:', albumPhotos.value); // Debug
  } finally {
    loadingPhotos.value = false;
  }
};

// Kullanıcının albüme eklediği fotoğrafları yükle
const loadUserAddedImages = (albumId) => {
  const saved = localStorage.getItem(`userPhotos_${props.userId}_album_${albumId}`);
  if (saved) {
    userAddedImages.value = JSON.parse(saved);
  } else {
    userAddedImages.value = [];
  }
};

// Kullanıcının albüme eklediği fotoğrafları kaydet
const saveUserAddedImages = (albumId) => {
  localStorage.setItem(`userPhotos_${props.userId}_album_${albumId}`, JSON.stringify(userAddedImages.value));
};

// Albüm detayında fotoğraf yükleme
const handleAlbumPhotoUpload = (event) => {
  const files = event.target.files;
  for (let file of files) {
    const url = URL.createObjectURL(file);
    userAddedImages.value.push(url);
  }
  // Kullanıcının eklediği fotoğrafları kaydet
  if (selectedAlbum.value) {
    saveUserAddedImages(selectedAlbum.value.id);
  }
};

const handleFileChange = (event) => {
  const files = event.target.files;
  for (let file of files) {
    const url = URL.createObjectURL(file);
    uploadedImages.value.push(url);
  }
  // Save to localStorage
  saveAlbumData();
};

const handleFileUpload = (event) => {
  const files = event.target.files;
  for (let file of files) {
    const url = URL.createObjectURL(file);
    uploadedImages.value.push(url);
  }
  // Save to localStorage
  saveAlbumData();
};

const createCategories = () => {
  selectedCategories.value.forEach(cat => {
    if (!albumCategories.value.includes(cat)) {
      albumCategories.value.push(cat);
    }
  });
  selectedCategories.value = [];
  albumStep.value = 'list';
  // Save to localStorage
  saveAlbumData();
};

const openCategory = (category) => {
  selectedCategory.value = category;
  albumStep.value = 'categoryDetail';
  // Load images for this category
  loadCategoryImages(category);
};

// Save album data to localStorage
const saveAlbumData = () => {
  const albumData = {
    albumCategories: albumCategories.value,
    uploadedImages: uploadedImages.value,
    selectedCategory: selectedCategory.value,
    albumStep: albumStep.value,
    creatingAlbum: creatingAlbum.value
  };
  localStorage.setItem(`albumData_${props.userId}`, JSON.stringify(albumData));
};

// Load album data from localStorage
const loadAlbumData = () => {
  const saved = localStorage.getItem(`albumData_${props.userId}`);
  if (saved) {
    const albumData = JSON.parse(saved);
    albumCategories.value = albumData.albumCategories || [];
    uploadedImages.value = albumData.uploadedImages || [];
    selectedCategory.value = albumData.selectedCategory || null;
    albumStep.value = albumData.albumStep || 'list';
    creatingAlbum.value = albumData.creatingAlbum || false;
  }
};

// Load images for specific category
const loadCategoryImages = (category) => {
  const saved = localStorage.getItem(`categoryImages_${props.userId}_${category}`);
  if (saved) {
    uploadedImages.value = JSON.parse(saved);
  } else {
    uploadedImages.value = [];
  }
};

// Save category-specific images
const saveCategoryImages = (category) => {
  localStorage.setItem(`categoryImages_${props.userId}_${category}`, JSON.stringify(uploadedImages.value));
};

// Watch for changes in selectedCategory to save/load images
watch(selectedCategory, (newCategory, oldCategory) => {
  if (oldCategory && albumStep.value === 'categoryDetail') {
    saveCategoryImages(oldCategory);
  }
  if (newCategory && albumStep.value === 'categoryDetail') {
    loadCategoryImages(newCategory);
  }
});

// Watch for changes to save data
watch([creatingAlbum, albumStep], () => {
  saveAlbumData();
});

// Initialize on mount
onMounted(() => {
  loadAlbumData();
});
</script>