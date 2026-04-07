<template>
  <div class="min-h-screen" :class="{ 'dark': isDarkMode }">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <div class="text-primary text-2xl font-bold">视频网站</div>
        </div>
        <!-- 桌面端导航菜单 -->
        <div class="hidden md:flex items-center space-x-6">
          <a href="/" class="font-medium hover:text-primary">首页</a>
          <a href="/trending" class="font-medium hover:text-primary">热门</a>
          <a href="/subscriptions" class="font-medium hover:text-primary">订阅</a>
          <router-link to="/history" class="font-medium hover:text-primary">历史</router-link>
          <router-link to="/favorites" class="font-medium hover:text-primary">收藏</router-link>
          <router-link to="/upload" class="font-medium hover:text-primary">上传</router-link>
        </div>
        <!-- 移动端搜索框 -->
        <div class="md:hidden relative mb-3 w-full">
          <input 
            type="text" 
            placeholder="搜索视频..." 
            class="search-input"
            v-model="searchQuery"
            @keyup.enter="handleSearch"
          />
          <button class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
            🔍
          </button>
        </div>
        <div class="flex items-center space-x-4">
          <!-- 桌面端搜索框 -->
          <div class="hidden md:block relative">
            <input 
              type="text" 
              placeholder="搜索视频..." 
              class="search-input"
              v-model="searchQuery"
              @keyup.enter="handleSearch"
            />
            <button class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              🔍
            </button>
          </div>
          <button class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600" @click="toggleTheme">
            {{ isDarkMode ? '🌞' : '🌙' }}
          </button>
          <!-- 移动端菜单按钮 -->
          <button class="md:hidden w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600" @click="mobileMenuOpen = !mobileMenuOpen">
            ☰
          </button>
          <div v-if="user" class="hidden md:block relative">
            <div 
              class="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center cursor-pointer" 
              @click="userMenuOpen = !userMenuOpen"
            >
              👤
            </div>
            <div 
              v-if="userMenuOpen" 
              class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2" 
              style="z-index: 1000;"
            >
              <div class="px-4 py-2 text-sm font-medium dark:text-white">{{ user.name }}</div>
              <div class="px-4 py-2 text-sm text-gray-600 dark:text-gray-400">{{ user.email }}</div>
              <div class="border-t my-1 dark:border-gray-700"></div>
              <button class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700" @click="handleLogout">退出登录</button>
            </div>
          </div>
          <div v-else-if="!user && !mobileMenuOpen" class="hidden md:flex items-center space-x-2">
            <router-link to="/login" class="btn btn-secondary">登录</router-link>
            <router-link to="/register" class="btn btn-primary">注册</router-link>
          </div>
        </div>
      </div>
      <!-- 移动端导航菜单 -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white dark:bg-gray-900 shadow-md">
        <div class="container mx-auto px-4 py-3 space-y-3">
          <a href="/" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">首页</a>
          <a href="/trending" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">热门</a>
          <a href="/subscriptions" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">订阅</a>
          <router-link to="/history" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">历史</router-link>
          <router-link to="/favorites" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">收藏</router-link>
          <router-link to="/upload" class="block py-2 font-medium hover:text-primary" @click="mobileMenuOpen = false">上传</router-link>
          <div v-if="user" class="pt-3 border-t dark:border-gray-700">
            <div class="flex items-center justify-between mb-2">
              <div>
                <div class="font-medium dark:text-white">{{ user.name }}</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">{{ user.email }}</div>
              </div>
              <div class="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                👤
              </div>
            </div>
            <button class="w-full py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700" @click="handleLogout; mobileMenuOpen = false">退出登录</button>
          </div>
          <div v-else class="pt-3 border-t dark:border-gray-700">
            <div class="flex space-x-2">
              <router-link to="/login" class="btn btn-secondary flex-1" @click="mobileMenuOpen = false">登录</router-link>
              <router-link to="/register" class="btn btn-primary flex-1" @click="mobileMenuOpen = false">注册</router-link>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主内容区 -->
    <main class="container mx-auto px-4 py-6">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="bg-white border-t mt-12">
      <div class="container mx-auto px-4 py-6">
        <div class="text-center text-gray-600 text-sm">
          © 2026 视频网站 版权所有
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const searchQuery = ref('')
const router = useRouter()
const route = useRoute()
const user = ref(null)
const mobileMenuOpen = ref(false)
const userMenuOpen = ref(false)

// 用户认证相关工具函数
const getCurrentUser = () => {
  const userData = localStorage.getItem('user')
  return userData ? JSON.parse(userData) : null
}

const login = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

const register = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

const logout = () => {
  localStorage.removeItem('user')
}

const isLoggedIn = () => {
  return !!localStorage.getItem('user')
}

// 主题管理相关工具函数
const getTheme = () => {
  return localStorage.getItem('theme') || 'light'
}

const setTheme = (theme) => {
  localStorage.setItem('theme', theme)
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const toggleAppTheme = () => {
  const currentTheme = getTheme()
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  setTheme(newTheme)
  return newTheme
}

const initTheme = () => {
  const theme = getTheme()
  setTheme(theme)
}

const isDarkMode = computed(() => {
  return getTheme() === 'dark'
})

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value)}`)
  }
}

const handleLogout = () => {
  logout()
  user.value = null
  router.push('/')
}

const toggleTheme = () => {
  toggleAppTheme()
}

const checkUser = () => {
  user.value = getCurrentUser()
}

// 监听路由变化，实时更新用户状态
watch(() => route.path, () => {
  checkUser()
})

onMounted(() => {
  checkUser()
  initTheme()
})
</script>