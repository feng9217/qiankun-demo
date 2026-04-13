import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    // 【关键】子应用名称
    qiankun('dtexchange', { useDevMode: true })
  ],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') }
  },
  server: {
    port: 5002,
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  }
})
