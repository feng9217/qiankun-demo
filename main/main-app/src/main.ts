import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
// 【关键】导入子应用注册函数
import { registerApps } from './registerApps'

// 【关键】render 函数 - 渲染主应用
const render = (container?: string | Element) => {
  const app = createApp(App)

  // 【关键】主应用路由配置
  const router = createRouter({
    // 【关键】根据是否在 qiankun 环境下使用不同的 basename
    history: createWebHistory(qiankunWindow.__POWERED_BY_QIANKUN__ ? '/main' : '/'),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') },
      { path: '/about', component: () => import('./views/About.vue') },
      // 【关键】子应用路由 - 当访问这些路由时，对应的子应用会被加载
      { path: '/app1/:page?', name: 'app1', component: () => import('./views/App1Wrapper.vue') },
      { path: '/app2/:page?', name: 'app2', component: () => import('./views/App2Wrapper.vue') },
      { path: '/app3/:page?', name: 'app3', component: () => import('./views/App3Wrapper.vue') }
    ]
  })

  app.use(router)

  // 【关键】挂载到传入的 container 或 #app
  if (container) {
    app.mount(container)
  } else {
    app.mount('#app')
  }

  // 【关键】注册所有子应用
  registerApps(router)
}

// 【关键】独立运行（直接访问主应用时）
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

// 【关键】qiankun 生命周期 - 当主应用作为子应用被加载时
renderWithQiankun({
  mount(props) {
    console.log('[main-app] mount', props)
    render(props.container?.querySelector('#app') || '#app')
  },
  bootstrap() {
    console.log('[main-app] bootstrap')
  },
  unmount() {
    console.log('[main-app] unmount')
  },
  update(props) {
    console.log('[main-app] update', props)
  }
})
