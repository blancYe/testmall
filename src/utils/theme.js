// 主题管理相关工具函数

// 获取当前主题
export const getTheme = () => {
  return localStorage.getItem('theme') || 'light'
}

// 设置主题
export const setTheme = (theme) => {
  localStorage.setItem('theme', theme)
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

// 切换主题
export const toggleTheme = () => {
  const currentTheme = getTheme()
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  setTheme(newTheme)
  return newTheme
}

// 初始化主题
export const initTheme = () => {
  const theme = getTheme()
  setTheme(theme)
}