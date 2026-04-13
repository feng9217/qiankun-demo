/**
 * 【关键文件】注册所有子应用
 *
 * 这是 Qiankun 微前端架构的核心文件
 * - 定义所有子应用的入口地址、挂载点和激活规则
 * - 统一管理子应用的加载和卸载
 */

import { registerMicroApps, start, setDefaultMountApp, initGlobalState } from 'qiankun'
import type { Router } from 'vue-router'

// 【关键】子应用配置列表
// 每个子项目都需要在这里注册才能被主应用加载
const apps = [
  // ============ app1 下的子项目 ============
  {
    // 【关键】name 必须全局唯一，建议使用 "所属应用-子项目名" 格式
    name: 'app1-dtcommon',
    // 【关键】entry - 子项目的入口地址，开发环境使用 localhost
    entry: '//localhost:5001',
    // 【关键】container - 子项目挂载的 DOM 元素 ID
    container: '#dtcommon-container',
    // 【关键】activeRule - 路由激活规则，可以是函数、字符串或数组
    // 当路由匹配这个规则时，对应的子应用会被加载
    activeRule: '/app1/dtcommon'
  },
  {
    name: 'app1-dtexchange',
    entry: '//localhost:5002',
    container: '#dtexchange-container',
    activeRule: '/app1/dtexchange'
  },

  // ============ app2 下的子项目 ============
  {
    name: 'app2-xxx',
    entry: '//localhost:5003',
    container: '#xxx-container',
    activeRule: '/app2/xxx'
  },

  // ============ app3 下的子项目 ============
  {
    name: 'app3-yyy',
    entry: '//localhost:5004',
    container: '#yyy-container',
    activeRule: '/app3/yyy'
  }
]

// 【关键】注册子应用函数
export const registerApps = (router: Router) => {
  // 注册所有子应用
  registerMicroApps(apps, {
    // 【可选】子应用加载前的回调
    beforeMount: [
      (app: any) => {
        console.log(`[主应用] before mount: ${app.name}`)
        // 可以在这里做一些准备工作
      }
    ],

    // 【可选】子应用挂载后的回调
    afterMount: [
      (app: any) => {
        console.log(`[主应用] after mount: ${app.name}`)
        // 可以在这里通知其他子应用
      }
    ],

    // 【可选】子应用卸载前的回调
    beforeUnmount: [
      (app: any) => {
        console.log(`[主应用] before unmount: ${app.name}`)
      }
    ],

    // 【可选】子应用卸载后的回调
    afterUnmount: [
      (app: any) => {
        console.log(`[主应用] after unmount: ${app.name}`)
      }
    ]
  })

  // 【关键】设置默认加载的子应用（当访问 / 时）
  setDefaultMountApp('/app1/dtcommon')

  // 【可选】启动预加载策略
  // 'all' - 预加载所有子应用
  // 'lazy' - 只预加载当前激活子应用的依赖
  // ['app1'] - 只预加载指定子应用
  start({
    prefetch: 'all',
    // 【可选】是否单例模式
    // true - 同一时间只会有一个子应用实例
    // false - 可以同时显示多个子应用
    singular: false,
    // 【可选】沙箱配置
    sandbox: {
      // 严格样式隔离
      strictStyleIsolation: false,
      // 实验性特性：自定义样式隔离策略
      experimentalStyleIsolation: true
    }
  })
}

// 【关键】全局状态管理
// 子应用可以通过 props 获取并修改全局状态
const globalState = initGlobalState({
  // 【关键】初始状态
  from: 'main-app',
  timestamp: Date.now(),
  // 【可选】其他全局数据
  user: null,
  theme: 'light'
})

// 【可选】导出全局状态供主应用其他模块使用
export { globalState }

// 【可选】定义状态变更处理器
export const onGlobalStateChange = (
  callback: (state: Record<string, any>, prev: Record<string, any>) => void,
  fireImmediately?: boolean
) => {
  return globalState.onGlobalStateChange(callback, fireImmediately)
}

// 【可选】设置全局状态
export const setGlobalState = (state: Record<string, any>) => {
  globalState.setGlobalState(state)
}
