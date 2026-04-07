// 收藏功能相关工具函数

// 添加到收藏
export const addToFavorites = (video) => {
  const favorites = getFavorites()
  // 检查是否已收藏
  if (!favorites.some(item => item.id === video.id)) {
    favorites.push(video)
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }
}

// 从收藏中移除
export const removeFromFavorites = (videoId) => {
  const favorites = getFavorites()
  const filteredFavorites = favorites.filter(item => item.id !== videoId)
  localStorage.setItem('favorites', JSON.stringify(filteredFavorites))
}

// 获取收藏列表
export const getFavorites = () => {
  const favorites = localStorage.getItem('favorites')
  return favorites ? JSON.parse(favorites) : []
}

// 检查是否已收藏
export const isFavorite = (videoId) => {
  const favorites = getFavorites()
  return favorites.some(item => item.id === videoId)
}

// 清空收藏
export const clearFavorites = () => {
  localStorage.removeItem('favorites')
}