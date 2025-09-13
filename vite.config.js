import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
// 引入按需导入插件
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// 引入 Element Plus 解析器
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // 自动导入 Element Plus 相关函数（如 ElMessage）
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    // 自动导入 Element Plus 组件
    Components({
      resolvers: [ElementPlusResolver()],
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173, // 前端开发服务器端口
    open: true, // 自动打开浏览器
    proxy: {
      // 代理到真实后端（解决跨域）
      '/api': {
        target: 'http://localhost:8080', // 你的后端服务器地址
        changeOrigin: true, // 允许跨域
        rewrite: (path) => path.replace(/^\/api/, ''),
        secure: false, // 如果是https，需要设置为false
      },
      // 代理到 Mock 数据（开发阶段使用）
      '/mock': {
        target: 'https://mock.apifox.cn/m1/7076201-6797368-default',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/mock/, ''),
        secure: false,
      },
    },
  },
  // 生产环境配置
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
