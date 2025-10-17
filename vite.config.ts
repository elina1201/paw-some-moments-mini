import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

// 递归复制目录
function copyDir(src: string, dest: string) {
  if (!existsSync(dest)) {
    mkdirSync(dest, { recursive: true })
  }
  const entries = readdirSync(src, { withFileTypes: true })
  for (const entry of entries) {
    const srcPath = join(src, entry.name)
    const destPath = join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      copyFileSync(srcPath, destPath)
    }
  }
}

export default defineConfig({
  plugins: [
    uni(),
    {
      name: 'copy-static',
      closeBundle() {
        // 复制 static 目录到打包输出目录
        const staticSrc = join(__dirname, 'static')
        const staticDest = join(__dirname, 'dist/dev/mp-weixin/static')
        if (existsSync(staticSrc)) {
          console.log('正在复制 static 目录...')
          copyDir(staticSrc, staticDest)
          console.log('static 目录复制完成')
        }
      }
    }
  ],
  build: {
    rollupOptions: {
      external: ['index.html'] // 忽略 index.html 入口文件检查
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('development') // 强制设置 NODE_ENV 为 development
  }
})