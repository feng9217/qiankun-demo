# Qiankun 微前端项目

基于 Qiankun 的微前端架构项目，展示复杂的嵌套子项目结构。

## 项目结构

```
qiankun-standalone/
├── main/                           # 【主应用】主应用入口
│   ├── main-app/                   # 主应用（主应用本身也可以是微前端）
│   │   ├── src/
│   │   │   ├── main.ts            # 入口文件
│   │   │   ├── App.vue
│   │   │   ├── registerApps.ts     # 【关键】注册所有子应用
│   │   │   └── views/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── package.json                # 主应用 workspace 配置
│
├── app1/                           # 【子应用1】包含多个可独立运行的子项目
│   ├── package.json                # app1 workspace 配置
│   └── app/
│       ├── dtcommon/              # 【子项目】公共模块（可独立运行）
│       │   ├── src/
│       │   │   ├── main.ts        # 【关键】导出 qiankun 生命周期
│       │   │   ├── App.vue
│       │   │   └── views/
│       │   ├── vite.config.ts
│       │   └── package.json
│       │
│       └── dtexchange/             # 【子项目】交易模块（可独立运行）
│           ├── src/
│           │   ├── main.ts
│           │   ├── App.vue
│           │   └── views/
│           ├── vite.config.ts
│           └── package.json
│
├── app2/                           # 【子应用2】
│   ├── package.json
│   └── app/
│       └── xxx/                   # 【子项目】
│
└── app3/                           # 【子应用3】
    ├── package.json
    └── app/
        └── yyy/                   # 【子项目】
```

## 架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                        主应用 (main)                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  registerMicroApps()                      │   │
│  │  • 注册 app1 的 dtcommon                                   │   │
│  │  • 注册 app1 的 dtexchange                                 │   │
│  │  • 注册 app2 的 xxx                                        │   │
│  │  • 注册 app3 的 yyy                                        │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   app1        │    │   app2        │    │   app3        │
│ ┌───────────┐ │    │ ┌───────────┐ │    │ ┌───────────┐ │
│ │dtcommon   │ │    │ │   xxx     │ │    │ │   yyy     │ │
│ │(子项目1)  │ │    │ │(子项目)   │ │    │ │(子项目)   │ │
│ └───────────┘ │    │ └───────────┘ │    │ └───────────┘ │
│ ┌───────────┐ │    └───────────────┘    └───────────────┘
│ │dtexchange │ │
│ │(子项目2)  │ │
│ └───────────┘ │
└───────────────┘
```

## 关键配置说明

### 1. 主应用注册子应用 (main/main-app/src/registerApps.ts)

```typescript
import { registerMicroApps, start } from 'qiankun'

// 【关键】注册所有子项目
registerMicroApps([
  // app1/dtcommon 子项目
  {
    name: 'app1-dtcommon',           // 【注意】name 需要全局唯一
    entry: '//localhost:5001',        // 【关键】子项目入口地址
    container: '#dtcommon-container', // 【关键】挂载点
    activeRule: '/app1/dtcommon'      // 【关键】激活规则（路由匹配）
  },
  // app1/dtexchange 子项目
  {
    name: 'app1-dtexchange',
    entry: '//localhost:5002',
    container: '#dtexchange-container',
    activeRule: '/app1/dtexchange'
  },
  // app2/xxx 子项目
  {
    name: 'app2-xxx',
    entry: '//localhost:5003',
    container: '#xxx-container',
    activeRule: '/app2/xxx'
  }
])

start({
  prefetch: 'all',  // 【建议】预加载所有子应用
  singular: false   // 【可选】false 表示多子应用可同时显示
})
```

### 2. 子项目入口文件 (app1/app/dtcommon/src/main.ts)

```typescript
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'

// 【关键】render 函数
const render = (container?: string | Element) => {
  const app = createApp(App)
  // 【关键】子项目使用独立的 basename
  const router = createRouter({
    history: createWebHistory(qiankunWindow.__POWERED_BY_QIANKUN__ ? '/app1/dtcommon' : '/'),
    routes: [/* ... */]
  })
  app.use(router)
  app.mount(container || '#app')
}

// 【关键】独立运行判断（开发时直接访问子项目）
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

// 【关键】qiankun 生命周期导出
renderWithQiankun({
  mount(props) {
    // 【关键】使用传入的 container 挂载
    render(props.container?.querySelector('#app') || '#app')
  },
  bootstrap() { /* 初始化 */ },
  unmount() { /* 卸载 */ }
})
```

### 3. vite.config.ts 子项目配置

```typescript
import qiankun from 'vite-plugin-qiankun'

export default defineConfig({
  plugins: [
    vue(),
    // 【关键】子应用名称，用于 qiankun 环境变量
    qiankun('dtcommon', { useDevMode: true })
  ],
  server: {
    port: 5001,
    headers: {
      // 【关键】允许跨域，否则主应用无法加载子应用
      'Access-Control-Allow-Origin': '*'
    }
  }
})
```

## 快速开始

```bash
# 进入项目目录
cd /Users/dianeqiafan/codeProjects/qiankun-standalone

# 安装所有依赖（使用 pnpm workspaces）
pnpm install

# 启动所有子项目进行开发
pnpm dev

# 或者单独启动某个子项目
pnpm --filter dtcommon dev     # 启动 dtcommon (端口 5001)
pnpm --filter dtexchange dev   # 启动 dtexchange (端口 5002)
pnpm --filter xxx dev          # 启动 xxx (端口 5003)
```

## 端口分配

| 子项目 | 端口 | 访问地址 |
|--------|------|----------|
| main-app | 5000 | http://localhost:5000 |
| dtcommon | 5001 | http://localhost:5001 |
| dtexchange | 5002 | http://localhost:5002 |
| xxx | 5003 | http://localhost:5003 |
| yyy | 5004 | http://localhost:5004 |

## 子项目路由规则

| 子项目 | 主应用路由 | 激活条件 |
|--------|-----------|----------|
| dtcommon | /app1/dtcommon | 访问 /app1/dtcommon 时加载 |
| dtexchange | /app1/dtexchange | 访问 /app1/dtexchange 时加载 |
| xxx | /app2/xxx | 访问 /app2/xxx 时加载 |
| yyy | /app3/yyy | 访问 /app3/yyy 时加载 |

## 主应用访问子项目

在主应用的路由配置中添加子应用容器：

```vue
<template>
  <div>
    <!-- 子应用1容器 -->
    <router-view />

    <!-- 【关键】dtcommon 子应用容器 -->
    <div id="dtcommon-container"></div>

    <!-- 【关键】dtexchange 子应用容器 -->
    <div id="dtexchange-container"></div>
  </div>
</template>
```

## 常见问题

### 1. 子项目之间如何共享状态？

```typescript
// 主应用初始化全局状态
import { initGlobalState } from 'qiankun'

const globalState = initGlobalState({ from: 'main-app' })

// 子应用获取全局状态
props.onGlobalStateChange?.((state) => {
  console.log('全局状态变化:', state)
})

// 子应用修改全局状态
props.setGlobalState?.({ from: 'app1-dtcommon', data: {} })
```

### 2. 子项目如何独立运行？

每个子项目都可以独立运行：
- 设置 `__POWERED_BY_QIANKUN__` 判断
- 独立运行时使用根路径 `/`
- 被加载时使用子项目路径 `/app1/dtcommon`

### 3. 如何部署？

生产环境需要：
1. 构建所有子项目
2. 将子项目部署到对应服务器
3. 配置主应用的 entry 地址为实际部署地址
4. 配置子项目的 basename 为实际路径
