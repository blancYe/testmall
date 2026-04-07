<template>
  <div class="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-12">
    <div class="text-center mb-8">
      <div class="text-primary text-4xl font-bold mb-2">视频网站</div>
      <div class="text-gray-600">登录您的账户</div>
    </div>
    <form @submit.prevent="handleLogin">
      <div class="mb-4">
        <label for="email" class="block text-gray-700 mb-2">邮箱</label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email" 
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        />
      </div>
      <div class="mb-6">
        <label for="password" class="block text-gray-700 mb-2">密码</label>
        <input 
          type="password" 
          id="password" 
          v-model="form.password" 
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        />
      </div>
      <button 
        type="submit" 
        class="w-full btn btn-primary mb-4"
      >
        登录
      </button>
      <div class="text-center">
        <span class="text-gray-600">还没有账户？</span>
        <router-link to="/register" class="text-primary ml-1 hover:underline">注册</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({
  email: '',
  password: ''
})

// 登录函数
const login = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

const handleLogin = () => {
  // 获取已注册用户列表
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  // 查找匹配的用户
  const user = users.find(user => user.email === form.value.email && user.password === form.value.password)
  if (user) {
    // 登录成功
    login(user)
    // 跳转到首页
    router.push('/')
  } else {
    // 登录失败
    alert('邮箱或密码错误')
  }
}
</script>