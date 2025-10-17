import { createSSRApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'

export function createApp() {
  const app = createSSRApp(App)
  
  // 使用Pinia作为状态管理
  const pinia = createPinia()
  app.use(pinia)
  
  return {
    app
  }
}

// 安全获取全局对象（兼容所有环境）
const safeGlobal = (() => {
  if (typeof globalThis !== 'undefined') return globalThis
  if (typeof self !== 'undefined') return self
  if (typeof window !== 'undefined') return window
  if (typeof global !== 'undefined') return global
  return Function('return this')()
})()

// 确保 __global 存在
if (!safeGlobal.__global) {
  safeGlobal.__global = {}
}

// 补全缺失方法（小程序环境专用）
safeGlobal.__global.getActiveAppWindow = safeGlobal.__global.getActiveAppWindow || (() => safeGlobal)
safeGlobal.getInstanceWindow = safeGlobal.getInstanceWindow || (() => safeGlobal)

App.mpType = 'app'

// 创建应用实例
const { app } = createApp()
app.mount('#app')
