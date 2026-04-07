// 用户认证相关工具函数

// 获取当前用户信息
export const getCurrentUser = () => {
  const userData = localStorage.getItem('user')
  return userData ? JSON.parse(userData) : null
}

// 登录
export const login = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

// 注册
export const register = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData))
}

// 退出登录
export const logout = () => {
  localStorage.removeItem('user')
}

// 检查用户是否已登录
export const isLoggedIn = () => {
  return !!localStorage.getItem('user')
}