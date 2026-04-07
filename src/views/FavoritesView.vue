<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">我的收藏</h1>
    <div v-if="favorites.length === 0" class="bg-white p-8 rounded-lg shadow-md text-center">
      <div class="text-4xl mb-4">❤️</div>
      <h2 class="text-xl font-bold mb-2">暂无收藏视频</h2>
      <p class="text-gray-500">收藏视频后，会显示在这里</p>
    </div>
    <div v-else class="bg-white p-6 rounded-lg shadow-md">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold">收藏的视频</h2>
        <button class="text-primary hover:underline" @click="handleClearFavorites">清空收藏</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div 
          v-for="video in favorites" 
          :key="video.id"
          class="video-card"
          @click="navigateToVideo(video.id)"
        >
          <div class="video-thumbnail">
            <img :src="video.thumbnail" :alt="video.title" class="w-full h-full object-cover" />
            <div class="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
              {{ video.duration }}
            </div>
            <button 
              class="absolute top-2 right-2 bg-black/60 text-white p-1.5 rounded-full hover:bg-black/80 transition-colors duration-200"
              @click.stop="handleRemoveFromFavorites(video.id)"
            >
              ❌
            </button>
          </div>
          <div class="video-info">
            <h3 class="video-title">{{ video.title }}</h3>
            <div class="video-meta">
              <div>{{ video.channel }}</div>
              <div>{{ video.views }} 次观看 • {{ video.date }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const favorites = ref([])

// 收藏相关工具函数
const getFavorites = () => {
  return JSON.parse(localStorage.getItem('favorites') || '[]')
}

const clearFavorites = () => {
  localStorage.removeItem('favorites')
}

const removeFromFavorites = (videoId) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  const updatedFavorites = favorites.filter(item => item.id !== videoId)
  localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
}

const loadFavorites = () => {
  favorites.value = getFavorites()
}

const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}

const handleClearFavorites = () => {
  if (confirm('确定要清空收藏吗？')) {
    clearFavorites()
    loadFavorites()
  }
}

const handleRemoveFromFavorites = (id) => {
  removeFromFavorites(id)
  loadFavorites()
}

onMounted(() => {
  loadFavorites()
})
</script>