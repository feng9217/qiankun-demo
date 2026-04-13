/**
 * 【关键文件】dtcommon 子项目入口
 *
 * 子项目需要：
 * 1. 支持独立运行（直接访问）时正常渲染
 * 2. 支持被主应用加载时导出 qiankun 生命周期
 */

import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// 【关键】render 函数 - 渲染子应用
const render = (container?: string | Element) => {
  const app = createApp(App)

  // 【关键】路由 basename - 根据是否在 qiankun 环境下使用不同的路径
  // qiankunWindow.__POWERED_BY_QIANKUN__ 为 true 时表示被主应用加载
  const basename = qiankunWindow.__POWERED_BY_QIANKUN__ ? '/app1/dtcommon' : '/'

  const router = createRouter({
    history: createWebHistory(basename),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') },
      { path: '/list', component: () => import('./views/List.vue') },
      { path: '/detail/:id?', component: () => import('./views/Detail.vue') }
    ]
  })

  app.use(router)

  // 【关键】挂载到指定容器
  if (container) {
    app.mount(container)
  } else {
    app.mount('#app')
  }

  return { app, router }
}

// 【关键】独立运行判断
// 当直接访问子项目时（不是被主应用加载），__POWERED_BY_QIANKUN__ 为 undefined
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  console.log('[dtcommon] 独立运行模式')
  render()
}

// 【关键】qiankun 生命周期导出
// 这些函数会被主应用在适当的时机调用
renderWithQiankun({
  /**
   * 【关键】bootstrap - 子应用初始化
   * 只会在子应用第一次加载时调用一次
   */
  bootstrap() {
    console.log('[dtcommon] bootstrap - 子应用初始化')
  },

  /**
   * 【关键】mount - 子应用挂载
   * 每次子应用被激活（显示）时都会调用
   * @param props 主应用传递的数据，包含：
   *   - container: 挂载点容器
   *   - onGlobalStateChange: 监听全局状态变化
   *   - setGlobalState: 设置全局状态
   *   - props: 主应用传递的其他属性
   */
  mount(props) {
    console.log('[dtcommon] mount - 子应用挂载', props)

    // 【建议】监听全局状态变化（来自主应用或其他子应用）
    props.onGlobalStateChange?.((state: Record<string, any>, prev: Record<string, any>) => {
      console.log('[dtcommon] 全局状态变化:', state, prev)
    }, true)

    // 【建议】向主应用发送消息
    props.setGlobalState?.({
      from: 'dtcommon',
      action: 'mounted',
      timestamp: Date.now()
    })

    // 【关键】挂载到传入的容器
    render(props.container?.querySelector('#app') || '#app')
  },

  /**
   * 【关键】unmount - 子应用卸载
   * 每次子应用被切换（隐藏）时都会调用
   */
  unmount() {
    console.log('[dtcommon] unmount - 子应用卸载')
    // 【建议】清理操作，如取消事件监听、清除定时器等
  },

  /**
   * 【可选】update - 子应用更新
   * 当主应用传递新的 props 时调用
   */
  update(props) {
    console.log('[dtcommon] update - 子应用更新', props)
  }
})
