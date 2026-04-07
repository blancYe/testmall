<template>
  <div class="max-w-7xl mx-auto">
    <!-- 视频播放器 -->
    <div class="player-container aspect-video mb-6">
      <video 
        ref="videoPlayer" 
        class="w-full h-full object-contain"
        :src="currentVideo?.videoUrl"
        controls
        autoplay
      >
        您的浏览器不支持视频播放
      </video>
    </div>

    <!-- 视频信息 -->
    <div class="bg-white p-6 rounded-lg shadow-md mb-6">
      <h1 class="text-2xl font-bold mb-4">{{ currentVideo?.title }}</h1>
      <div class="flex flex-wrap items-center gap-4 mb-4">
        <div class="flex items-center">
          <div class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mr-3">
            👤
          </div>
          <div>
            <div class="font-medium">{{ currentVideo?.channel }}</div>
            <div class="text-sm text-gray-500">1.2M 订阅者</div>
          </div>
          <button class="btn btn-primary ml-4">订阅</button>
        </div>
        <div class="flex items-center space-x-6">
          <button class="flex items-center space-x-2 text-gray-600 hover:text-primary">
            <span>👍</span>
            <span>12K</span>
          </button>
          <button class="flex items-center space-x-2 text-gray-600 hover:text-primary">
            <span>👎</span>
            <span>342</span>
          </button>
          <button class="flex items-center space-x-2 text-gray-600 hover:text-primary">
            <span>🔗</span>
            <span>分享</span>
          </button>
          <button 
            class="flex items-center space-x-2" 
            :class="isFavorite ? 'text-red-500' : 'text-gray-600 hover:text-primary'"
            @click="toggleFavorite"
          >
            <span>{{ isFavorite ? '❤️' : '🤍' }}</span>
            <span>{{ isFavorite ? '已收藏' : '收藏' }}</span>
          </button>
        </div>
      </div>
      <div class="border-t pt-4">
        <div class="flex items-center justify-between mb-2">
          <div class="font-medium">{{ currentVideo?.views }} 次观看 • {{ currentVideo?.date }}</div>
        </div>
        <div class="text-gray-700">
          {{ currentVideo?.description }}
        </div>
      </div>
    </div>

    <!-- 评论区 -->
    <div class="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 class="text-xl font-bold mb-4">{{ comments.length }} 条评论</h2>
      <div v-if="user" class="mb-6">
        <textarea 
          v-model="newComment" 
          placeholder="添加评论..." 
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          rows="3"
        ></textarea>
        <div class="flex justify-end mt-2">
          <button class="btn btn-primary" @click="addComment">发布评论</button>
        </div>
      </div>
      <div v-else class="mb-6 p-4 bg-gray-50 rounded-md">
        <p class="text-center">
          <router-link to="/login" class="text-primary hover:underline">登录</router-link> 后才能评论
        </p>
      </div>
      <div class="space-y-4">
        <div v-for="comment in comments" :key="comment.id" class="border-b pb-4">
          <div class="flex gap-3">
            <div class="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
              👤
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <div class="font-medium">{{ comment.user }}</div>
                <div class="text-sm text-gray-500">{{ comment.date }}</div>
              </div>
              <div class="text-gray-700">{{ comment.content }}</div>
              <div class="flex items-center mt-2">
                <button class="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary">
                  <span>👍</span>
                  <span>{{ comment.likes }}</span>
                </button>
                <button class="flex items-center space-x-1 text-sm text-gray-500 hover:text-primary ml-6">
                  <span>回复</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 相关推荐 -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h2 class="text-xl font-bold mb-4">相关推荐</h2>
      <div class="space-y-4">
        <div 
          v-for="video in relatedVideos" 
          :key="video.id"
          class="flex gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded"
          @click="navigateToVideo(video.id)"
        >
          <div class="relative w-48 aspect-video bg-gray-200 flex-shrink-0">
            <img :src="video.thumbnail" :alt="video.title" class="w-full h-full object-cover" />
            <div class="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
              {{ video.duration }}
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-medium mb-1 line-clamp-2">{{ video.title }}</h3>
            <div class="text-sm text-gray-500 line-clamp-1">{{ video.channel }}</div>
            <div class="text-sm text-gray-500">{{ video.views }} 次观看 • {{ video.date }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const videoPlayer = ref(null)
const user = ref(null)
const newComment = ref('')
const comments = ref([])
const isFavorite = ref(false)

// 用户认证相关工具函数
const getCurrentUser = () => {
  const userData = localStorage.getItem('user')
  return userData ? JSON.parse(userData) : null
}

// 历史记录相关工具函数
const addToHistory = (video) => {
  const history = JSON.parse(localStorage.getItem('history') || '[]')
  const existingIndex = history.findIndex(item => item.id === video.id)
  
  if (existingIndex !== -1) {
    history.splice(existingIndex, 1)
  }
  
  history.unshift({
    ...video,
    watchedAt: new Date().toISOString()
  })
  
  localStorage.setItem('history', JSON.stringify(history.slice(0, 50)))
}

// 收藏相关工具函数
const addToFavorites = (video) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  if (!favorites.find(item => item.id === video.id)) {
    favorites.push(video)
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }
}

const removeFromFavorites = (videoId) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  const updatedFavorites = favorites.filter(item => item.id !== videoId)
  localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
}

const checkIsFavorite = (videoId) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
  return favorites.some(item => item.id === videoId)
}

// 模拟视频数据
const videos = [
  {
    id: 1,
    title: 'Vue 3 入门教程 - 从基础到进阶',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue%203%20tutorial%20thumbnail%20with%20code%20and%20interface&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    channel: '前端技术频道',
    views: '120,000',
    date: '2天前',
    duration: '25:30',
    category: 'tech',
    description: '本教程将带你从Vue 3的基础概念开始，逐步深入到进阶特性，包括Composition API、Teleport、Suspense等。通过实际项目案例，让你快速掌握Vue 3的核心功能和最佳实践。'
  },
  { 
    id: 2,
    title: '2026年最新电影预告合集',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20trailer%20collage%202026&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    channel: '电影资讯',
    views: '350,000',
    date: '1周前',
    duration: '10:15',
    category: 'entertainment',
    description: '2026年最值得期待的电影预告合集，包含科幻、动作、喜剧等多种类型，让你提前了解明年的电影市场。'
  },
  { 
    id: 3,
    title: '健康饮食指南 - 如何搭配营养均衡的餐食',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20food%20platter%20with%20vegetables%20and%20protein&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    channel: '健康生活',
    views: '85,000',
    date: '3天前',
    duration: '18:45',
    category: 'lifestyle',
    description: '本视频将为你介绍如何搭配营养均衡的餐食，包括蛋白质、碳水化合物、脂肪的合理比例，以及各种营养素的食物来源。'
  },
  { 
    id: 4,
    title: '2026年世界杯精彩集锦',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=football%20world%20cup%20highlights%202026&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    channel: '体育频道',
    views: '520,000',
    date: '5天前',
    duration: '15:20',
    category: 'sports',
    description: '2026年世界杯精彩集锦，包括进球、助攻、扑救等精彩瞬间，让你感受足球的魅力。'
  },
  { 
    id: 5,
    title: 'React vs Vue - 2026年最新对比',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20vs%20Vue%20comparison%20chart%202026&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    channel: '前端技术频道',
    views: '95,000',
    date: '1周前',
    duration: '22:10',
    category: 'tech',
    description: '本视频将对比React和Vue在2026年的最新版本，包括性能、生态、开发体验等方面，帮助你选择适合自己的前端框架。'
  },
  { 
    id: 6,
    title: '旅行vlog - 日本东京5日游',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tokyo%20Japan%20travel%20vlog%20thumbnail&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    channel: '旅行日记',
    views: '150,000',
    date: '2周前',
    duration: '30:45',
    category: 'lifestyle',
    description: '日本东京5日游vlog，带你游览东京的著名景点，品尝当地美食，体验日本文化。'
  },
  { 
    id: 7,
    title: 'NBA 2026赛季精彩扣篮集锦',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=NBA%20dunk%20highlight%202026&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    channel: '体育频道',
    views: '420,000',
    date: '3天前',
    duration: '8:30',
    category: 'sports',
    description: 'NBA 2026赛季精彩扣篮集锦，包括各种高难度扣篮动作，让你感受篮球的激情。'
  },
  { 
    id: 8,
    title: '2026年最受欢迎的手机游戏推荐',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20games%20collection%202026&image_size=landscape_16_9',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    channel: '游戏频道',
    views: '280,000',
    date: '1周前',
    duration: '12:40',
    category: 'entertainment',
    description: '2026年最受欢迎的手机游戏推荐，包括动作、冒险、策略等多种类型，让你找到适合自己的游戏。'
  }
]

// 模拟评论数据
const loadComments = () => {
  const videoId = parseInt(route.params.id)
  // 模拟不同视频的评论
  const videoComments = {
    1: [
      {
        id: 1,
        user: '前端爱好者',
        content: '非常详细的Vue 3教程，学到了很多，感谢分享！',
        date: '1天前',
        likes: 45
      },
      {
        id: 2,
        user: 'Vue开发者',
        content: 'Composition API真的很强大，比Options API更灵活',
        date: '2天前',
        likes: 23
      }
    ],
    2: [
      {
        id: 3,
        user: '电影迷',
        content: '这些电影看起来都很精彩，期待上映！',
        date: '3天前',
        likes: 67
      }
    ],
    3: [
      {
        id: 4,
        user: '健康生活',
        content: '这个饮食指南很实用，已经开始按照建议调整饮食了',
        date: '4天前',
        likes: 34
      }
    ]
  }
  comments.value = videoComments[videoId] || []
}

// 获取当前视频
const currentVideo = computed(() => {
  const videoId = parseInt(route.params.id)
  return videos.find(video => video.id === videoId)
})

// 获取相关推荐视频
const relatedVideos = computed(() => {
  if (!currentVideo.value) return []
  return videos
    .filter(video => video.id !== currentVideo.value.id && video.category === currentVideo.value.category)
    .slice(0, 5)
})

// 导航到视频详情页
const navigateToVideo = (id) => {
  router.push(`/video/${id}`)
}

// 添加评论
const addComment = () => {
  if (newComment.value.trim() && user.value) {
    const newCommentObj = {
      id: comments.value.length + 1,
      user: user.value.name,
      content: newComment.value.trim(),
      date: '刚刚',
      likes: 0
    }
    comments.value.unshift(newCommentObj)
    newComment.value = ''
  }
}

// 切换收藏状态
const toggleFavorite = () => {
  if (currentVideo.value) {
    if (isFavorite.value) {
      removeFromFavorites(currentVideo.value.id)
    } else {
      addToFavorites(currentVideo.value)
    }
    isFavorite.value = !isFavorite.value
  }
}

// 组件挂载后自动播放视频
onMounted(() => {
  user.value = getCurrentUser()
  loadComments()
  // 添加到播放历史
  if (currentVideo.value) {
    addToHistory(currentVideo.value)
    // 检查是否已收藏
    isFavorite.value = checkIsFavorite(currentVideo.value.id)
  }
  if (videoPlayer.value) {
    videoPlayer.value.play()
  }
})
</script>