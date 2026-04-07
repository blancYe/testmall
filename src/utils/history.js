// 播放历史记录相关工具函数

// 添加播放历史
export const addToHistory = (video) => {
  const history = getHistory()
  // 移除已存在的相同视频
  const filteredHistory = history.filter(item => item.id !== video.id)
  // 添加到历史记录开头
  filteredHistory.unshift({
    ...video,
    watchedAt: new Date().toISOString()
  })
  // 限制历史记录数量
  const limitedHistory = filteredHistory.slice(0, 50)
  localStorage.setItem('watchHistory', JSON.stringify(limitedHistory))
}

// 获取播放历史
export const getHistory = () => {
  const history = localStorage.getItem('watchHistory')
  return history ? JSON.parse(history) : []
}

// 清空播放历史
export const clearHistory = () => {
  localStorage.removeItem('watchHistory')
}

// 从播放历史中移除单个视频
export const removeFromHistory = (videoId) => {
  const history = getHistory()
  const filteredHistory = history.filter(item => item.id !== videoId)
  localStorage.setItem('watchHistory', JSON.stringify(filteredHistory))
}