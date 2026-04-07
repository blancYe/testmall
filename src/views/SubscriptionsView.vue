<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">我的订阅</h1>
    <div class="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 class="text-xl font-semibold mb-4">订阅的频道</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div v-for="channel in subscribedChannels" :key="channel.id" class="flex flex-col items-center">
          <div class="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center mb-2">
            👤
          </div>
          <div class="text-center text-sm font-medium">{{ channel.name }}</div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div 
        v-for="video in subscriptionVideos" 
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 模拟订阅的频道数据
const subscribedChannels = [
  { id: 1, name: '前端技术频道' },
  { id: 2, name: '电影资讯' },
  { id: 3, name: '健康生活' },
  { id: 4, name: '体育频道' },
  { id: 5, name: '旅行日记' },
  { id: 6, name: '游戏频道' }
]

// 模拟订阅的视频数据
const subscriptionVideos = [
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
  }
]

// 导航到视频详情页
const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}
</script>