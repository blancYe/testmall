<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">搜索结果: {{ searchQuery }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div 
        v-for="video in searchResults" 
        :key="video.id"
        class="video-card"
        @click="navigateToVideo(video.id)"
      >
        <div class="video-thumbnail">
          <img :src="video.thumbnail" :alt="video.title" class="w-full h-full object-cover" />
          <div class="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
            {{ video.duration }}
          </div>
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
    <div v-if="searchResults.length === 0" class="text-center py-12">
      <div class="text-4xl mb-4">🔍</div>
      <h2 class="text-xl font-bold mb-2">未找到相关视频</h2>
      <p class="text-gray-500">尝试使用其他关键词搜索</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const searchQuery = ref('')

// 模拟视频数据
const videos = [
  {
    id: 1,
    title: 'Vue 3 入门教程 - 从基础到进阶',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue%203%20tutorial%20thumbnail%20with%20code%20and%20interface&image_size=landscape_16_9',
    channel: '前端技术频道',
    views: '120,000',
    date: '2天前',
    duration: '25:30',
    category: 'tech'
  },
  {
    id: 2,
    title: '2026年最新电影预告合集',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20trailer%20collage%202026&image_size=landscape_16_9',
    channel: '电影资讯',
    views: '350,000',
    date: '1周前',
    duration: '10:15',
    category: 'entertainment'
  },
  {
    id: 3,
    title: '健康饮食指南 - 如何搭配营养均衡的餐食',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20food%20platter%20with%20vegetables%20and%20protein&image_size=landscape_16_9',
    channel: '健康生活',
    views: '85,000',
    date: '3天前',
    duration: '18:45',
    category: 'lifestyle'
  },
  {
    id: 4,
    title: '2026年世界杯精彩集锦',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=football%20world%20cup%20highlights%202026&image_size=landscape_16_9',
    channel: '体育频道',
    views: '520,000',
    date: '5天前',
    duration: '15:20',
    category: 'sports'
  },
  {
    id: 5,
    title: 'React vs Vue - 2026年最新对比',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20vs%20Vue%20comparison%20chart%202026&image_size=landscape_16_9',
    channel: '前端技术频道',
    views: '95,000',
    date: '1周前',
    duration: '22:10',
    category: 'tech'
  },
  {
    id: 6,
    title: '旅行vlog - 日本东京5日游',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tokyo%20Japan%20travel%20vlog%20thumbnail&image_size=landscape_16_9',
    channel: '旅行日记',
    views: '150,000',
    date: '2周前',
    duration: '30:45',
    category: 'lifestyle'
  },
  {
    id: 7,
    title: 'NBA 2026赛季精彩扣篮集锦',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=NBA%20dunk%20highlight%202026&image_size=landscape_16_9',
    channel: '体育频道',
    views: '420,000',
    date: '3天前',
    duration: '8:30',
    category: 'sports'
  },
  {
    id: 8,
    title: '2026年最受欢迎的手机游戏推荐',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20games%20collection%202026&image_size=landscape_16_9',
    channel: '游戏频道',
    views: '280,000',
    date: '1周前',
    duration: '12:40',
    category: 'entertainment'
  }
]

// 搜索结果
const searchResults = computed(() => {
  if (!searchQuery.value) return []
  const query = searchQuery.value.toLowerCase()
  return videos.filter(video => 
    video.title.toLowerCase().includes(query) || 
    video.channel.toLowerCase().includes(query) ||
    video.category.toLowerCase().includes(query)
  )
})

// 导航到视频详情页
const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}

// 组件挂载时获取搜索参数
onMounted(() => {
  searchQuery.value = route.query.q || ''
})
</script>