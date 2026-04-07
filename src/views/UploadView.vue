<template>
  <div class="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md mt-12">
    <div class="text-center mb-8">
      <div class="text-primary text-2xl font-bold mb-2">上传视频</div>
      <div class="text-gray-600">分享您的精彩内容</div>
    </div>
    <form @submit.prevent="handleUpload">
      <div class="mb-6">
        <label class="block text-gray-700 mb-2">视频文件</label>
        <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors duration-200">
          <input 
            type="file" 
            ref="fileInput" 
            accept="video/*" 
            class="hidden"
            @change="handleFileChange"
          />
          <button 
            type="button" 
            class="btn btn-secondary mb-4"
            @click="fileInput.click()"
          >
            选择文件
          </button>
          <div v-if="selectedFile" class="text-sm text-gray-600">
            {{ selectedFile.name }}
          </div>
          <div v-else class="text-sm text-gray-500">
            拖拽文件到此处或点击选择文件
          </div>
        </div>
      </div>
      <div class="mb-4">
        <label for="title" class="block text-gray-700 mb-2">视频标题</label>
        <input 
          type="text" 
          id="title" 
          v-model="form.title" 
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        />
      </div>
      <div class="mb-4">
        <label for="description" class="block text-gray-700 mb-2">视频描述</label>
        <textarea 
          id="description" 
          v-model="form.description" 
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          rows="4"
        ></textarea>
      </div>
      <div class="mb-6">
        <label for="category" class="block text-gray-700 mb-2">分类</label>
        <select 
          id="category" 
          v-model="form.category" 
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          required
        >
          <option value="">选择分类</option>
          <option value="tech">科技</option>
          <option value="entertainment">娱乐</option>
          <option value="sports">体育</option>
          <option value="lifestyle">生活</option>
          <option value="education">教育</option>
        </select>
      </div>
      <div class="flex justify-end space-x-4">
        <router-link to="/" class="btn btn-secondary">取消</router-link>
        <button 
          type="submit" 
          class="btn btn-primary"
          :disabled="!selectedFile || !form.title || !form.category"
        >
          上传视频
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const fileInput = ref(null)
const selectedFile = ref(null)
const form = ref({
  title: '',
  description: '',
  category: ''
})

const handleFileChange = (event) => {
  selectedFile.value = event.target.files[0]
}

const handleUpload = () => {
  // 模拟上传过程
  if (selectedFile.value && form.value.title && form.value.category) {
    // 这里可以添加实际的上传逻辑
    console.log('上传视频:', form.value.title)
    console.log('文件:', selectedFile.value)
    // 跳转到首页
    router.push('/')
  }
}
</script>