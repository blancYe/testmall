<template>
  <div class="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-12">
    <div class="text-center mb-8">
      <div class="text-primary text-4xl font-bold mb-2">视频网站</div>
      <div class="text-gray-600">创建新账户</div>
    </div>
    <form @submit.prevent="handleRegister">
      <div class="mb-4">
        <label for="name" class="block text-gray-700 mb-2">用户名</label>
        <input 
          type="text" 
          id="name" 
          v-model="form.name" 
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        />
      </div>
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
          minlength="6"
        />
      </div>
      <button 
        type="submit" 
        class="w-full btn btn-primary mb-4"
      >
        注册
      </button>
      <div class="text-center">
        <span class="text-gray-600">已有账户？</span>
        <router-link to="/login" class="text-primary ml-1 hover:underline">登录</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({
  name: '',
  email: '',
  password: ''
})

// 注册函数
const register = (userData) => {
  // 获取已注册用户列表
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  // 检查邮箱是否已注册
  const existingUser = users.find(user => user.email === userData.email)
  if (existingUser) {
    alert('该邮箱已注册')
    return false
  }
  // 添加新用户
  users.push(userData)
  // 保存用户列表
  localStorage.setItem('users', JSON.stringify(users))
  // 保存当前登录用户
  localStorage.setItem('user', JSON.stringify(userData))
  return true
}

const handleRegister = () => {
  // 模拟注册验证
  if (form.value.name && form.value.email && form.value.password) {
    // 生成唯一ID
    const userId = Date.now()
    // 存储用户信息到本地存储
    const success = register({
      id: userId,
      email: form.value.email,
      name: form.value.name,
      password: form.value.password
    })
    if (success) {
      // 跳转到首页
      router.push('/')
    }
  }
}
</script>