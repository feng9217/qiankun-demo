/**
 * 【关键文件】dtexchange 子项目入口
 */

import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const render = (container?: string | Element) => {
  const app = createApp(App)

  // 【关键】路由 basename
  const basename = qiankunWindow.__POWERED_BY_QIANKUN__ ? '/app1/dtexchange' : '/'

  const router = createRouter({
    history: createWebHistory(basename),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') },
      { path: '/order', component: () => import('./views/Order.vue') },
      { path: '/trade', component: () => import('./views/Trade.vue') }
    ]
  })

  app.use(router)
  app.mount(container || '#app')
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

renderWithQiankun({
  bootstrap() {
    console.log('[dtexchange] bootstrap')
  },
  mount(props) {
    console.log('[dtexchange] mount', props)
    render(props.container?.querySelector('#app') || '#app')
  },
  unmount() {
    console.log('[dtexchange] unmount')
  }
})
