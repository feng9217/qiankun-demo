import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const render = (container?: string | Element) => {
  const app = createApp(App)
  const basename = qiankunWindow.__POWERED_BY_QIANKUN__ ? '/app2/xxx' : '/'
  const router = createRouter({
    history: createWebHistory(basename),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') }
    ]
  })
  app.use(router)
  app.mount(container || '#app')
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

renderWithQiankun({
  mount(props) {
    render(props.container?.querySelector('#app') || '#app')
  },
  bootstrap() { console.log('[xxx] bootstrap') },
  unmount() { console.log('[xxx] unmount') }
})
