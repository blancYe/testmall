<template>
  <div>
    <!-- 分类标签 -->
    <div class="flex overflow-x-auto space-x-2 py-4 mb-6">
      <div 
        v-for="category in categories" 
        :key="category.id"
        class="category-chip" 
        :class="{ active: activeCategory === category.id }"
        @click="activeCategory = category.id"
      >
        {{ category.name }}
      </div>
    </div>

    <!-- 视频列表 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div 
        v-for="video in filteredVideos" 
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
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeCategory = ref('all')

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

// 分类数据
const categories = [
  { id: 'all', name: '全部' },
  { id: 'tech', name: '科技' },
  { id: 'entertainment', name: '娱乐' },
  { id: 'sports', name: '体育' },
  { id: 'lifestyle', name: '生活' },
  { id: 'education', name: '教育' }
]

// 根据分类筛选视频
const filteredVideos = computed(() => {
  if (activeCategory.value === 'all') {
    return videos
  }
  return videos.filter(video => video.category === activeCategory.value)
})

// 导航到视频详情页
const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}
</script>