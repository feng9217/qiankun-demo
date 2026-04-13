import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'
import { resolve } from 'path'

// 【关键】dtcommon 子项目配置
export default defineConfig({
  plugins: [
    vue(),
    // 【关键】子项目名称，需要与 main.ts 中 renderWithQiankun 使用的名称一致
    // 这个名称会作为 qiankun 环境变量的前缀
    qiankun('dtcommon', {
      useDevMode: true  // 【建议】开发模式下启用，方便调试
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5001,
    headers: {
      // 【关键】允许跨域，否则主应用无法加载此子应用
      'Access-Control-Allow-Origin': '*'
    }
  }
})
