<template>
  <div class="home">
    <h2>Qiankun 微前端方案</h2>
    <p>Qiankun 是蚂蚁金服开源的微前端解决方案，基于 single-spa 封装，提供了更加完善的功能。</p>

    <div class="features">
      <div class="feature-card">
        <h3>简单易用</h3>
        <p>只需几个 API 即可启动微前端，上手非常容易。</p>
      </div>
      <div class="feature-card">
        <h3>JS 沙箱</h3>
        <p>实现子应用之间的 JS 隔离，避免全局污染。</p>
      </div>
      <div class="feature-card">
        <h3>CSS 隔离</h3>
        <p>自动隔离子应用之间的样式，防止样式冲突。</p>
      </div>
      <div class="feature-card">
        <h3>预加载</h3>
        <p>prefetch 功能可以预加载子应用，提升加载速度。</p>
      </div>
    </div>

    <div class="architecture">
      <h3>架构图</h3>
      <pre class="diagram">
┌─────────────────────────────────────────────┐
│                   主应用                     │
│  ┌─────────────────────────────────────┐   │
│  │         registerMicroApps()         │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
            │                │
            ▼                ▼
┌───────────────┐  ┌───────────────┐
│   Vue 子应用    │  │  React 子应用   │
│  (localhost   │  │  (localhost   │
│    :5001)     │  │    :5002)     │
└───────────────┘  └───────────────┘</pre>
    </div>
  </div>
</template>

<style scoped>
.home h2 { color: #667eea; margin-bottom: 1rem; }
.home > p { color: #666; line-height: 1.8; margin-bottom: 2rem; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
.feature-card { background: #f8f9ff; padding: 1.5rem; border-radius: 10px; border-left: 4px solid #667eea; }
.feature-card h3 { color: #667eea; margin-bottom: 0.5rem; }
.feature-card p { color: #666; font-size: 0.9rem; line-height: 1.6; margin: 0; }
.architecture { background: #f8f9ff; padding: 1.5rem; border-radius: 10px; }
.architecture h3 { color: #667eea; margin-bottom: 1rem; }
.diagram { background: #1e1e1e; color: #d4d4d4; padding: 1.5rem; border-radius: 8px; overflow-x: auto; font-family: 'Monaco', 'Menlo', monospace; font-size: 0.85rem; line-height: 1.5; }
</style>
