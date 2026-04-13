import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { registerMicroApps, start } from 'qiankun'

const render = (container?: string | Element) => {
  const app = createApp(App)
  const router = createRouter({
    history: createWebHistory(qiankunWindow.__POWERED_BY_QIANKUN__ ? '/qiankun-main' : '/'),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') },
      { path: '/about', component: () => import('./views/About.vue') }
    ]
  })
  app.use(router)
  app.mount(container || '#app')
}

// 独立运行
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

// 注册子应用
registerMicroApps([
  {
    name: 'subapp-vue',
    entry: '//localhost:5001',
    container: '#subapp-container',
    activeRule: '/subapp'
  }
], {
  beforeMount: [(app) => console.log('[主应用] before mount', app.name)],
  afterMount: [(app) => console.log('[主应用] after mount', app.name)]
})

start({ prefetch: 'all', singular: false })

renderWithQiankun({
  mount(props) {
    console.log('[main-app] mount', props)
    render(props.container?.querySelector('#app') || '#app')
  },
  bootstrap() { console.log('[main-app] bootstrap') },
  unmount() { console.log('[main-app] unmount') },
  update(props) { console.log('[main-app] update', props) }
})
