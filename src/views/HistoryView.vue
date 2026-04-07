<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">播放历史</h1>
    <div v-if="history.length === 0" class="bg-white p-8 rounded-lg shadow-md text-center">
      <div class="text-4xl mb-4">📺</div>
      <h2 class="text-xl font-bold mb-2">暂无播放历史</h2>
      <p class="text-gray-500">观看视频后，历史记录将显示在这里</p>
    </div>
    <div v-else class="bg-white p-6 rounded-lg shadow-md">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold">最近观看</h2>
        <button class="text-primary hover:underline" @click="handleClearHistory">清空历史</button>
      </div>
      <div class="space-y-4">
        <div 
          v-for="item in history" 
          :key="item.id"
          class="flex gap-4 cursor-pointer hover:bg-gray-50 p-3 rounded"
          @click="navigateToVideo(item.id)"
        >
          <div class="relative w-48 aspect-video bg-gray-200 flex-shrink-0">
            <img :src="item.thumbnail" :alt="item.title" class="w-full h-full object-cover" />
            <div class="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
              {{ item.duration }}
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-medium mb-1 line-clamp-2">{{ item.title }}</h3>
            <div class="text-sm text-gray-500 line-clamp-1">{{ item.channel }}</div>
            <div class="text-sm text-gray-500">{{ formatDate(item.watchedAt) }}</div>
          </div>
          <button 
            class="text-gray-400 hover:text-red-500 flex-shrink-0"
            @click.stop="handleRemoveFromHistory(item.id)"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const history = ref([])

// 历史记录相关工具函数
const getHistory = () => {
  return JSON.parse(localStorage.getItem('history') || '[]')
}

const clearHistory = () => {
  localStorage.removeItem('history')
}

const removeFromHistory = (videoId) => {
  const history = JSON.parse(localStorage.getItem('history') || '[]')
  const updatedHistory = history.filter(item => item.id !== videoId)
  localStorage.setItem('history', JSON.stringify(updatedHistory))
}

const loadHistory = () => {
  history.value = getHistory()
}

const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}

const handleClearHistory = () => {
  if (confirm('确定要清空播放历史吗？')) {
    clearHistory()
    loadHistory()
  }
}

const handleRemoveFromHistory = (id) => {
  removeFromHistory(id)
  loadHistory()
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor(diff / (1000 * 60))

  if (days > 0) {
    return `${days}天前`
  } else if (hours > 0) {
    return `${hours}小时前`
  } else if (minutes > 0) {
    return `${minutes}分钟前`
  } else {
    return '刚刚'
  }
}

onMounted(() => {
  loadHistory()
})
</script>