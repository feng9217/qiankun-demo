<template>
  <div class="about">
    <h2>关于 Qiankun 微前端</h2>

    <div class="section">
      <h3>什么是微前端？</h3>
      <p>微前端是一种将微服务理念应用于前端的方法，旨在解决大型前端应用的复杂性问题。它将大型应用拆分为多个独立、可管理的子应用，每个子应用可以独立开发、测试和部署。</p>
    </div>

    <div class="section">
      <h3>为什么选择 Qiankun？</h3>
      <ul>
        <li>📦 <strong>开箱即用</strong> - 提供完整的微前端解决方案，只需几个 API 即可启动</li>
        <li>🔒 <strong>安全隔离</strong> - JS 和 CSS 自动隔离，防止子应用之间互相污染</li>
        <li>⚡ <strong>性能优化</strong> - 支持预加载和并行加载，提升应用加载速度</li>
        <li>🎯 <strong>简单 API</strong> - 容易学习和使用，上手成本低</li>
        <li>🌐 <strong>广泛兼容</strong> - 支持 Vue、React、Angular 等多种前端框架</li>
      </ul>
    </div>

    <div class="section">
      <h3>核心概念</h3>
      <div class="concept-grid">
        <div class="concept">
          <h4>主应用</h4>
          <p>负责注册子应用、管理路由、共享状态。子应用被主应用动态加载和卸载。</p>
        </div>
        <div class="concept">
          <h4>子应用</h4>
          <p>独立开发和部署的应用，可以是 Vue、React 或其他框架构建的应用。</p>
        </div>
        <div class="concept">
          <h4>沙箱隔离</h4>
          <p>每个子应用运行在独立的 JavaScript 沙箱中，全局变量不会互相影响。</p>
        </div>
        <div class="concept">
          <h4>样式隔离</h4>
          <p>子应用的 CSS 样式不会影响其他子应用和主应用，防止样式冲突。</p>
        </div>
      </div>
    </div>

    <div class="section">
      <h3>生命周期</h3>
      <p>子应用需要导出以下生命周期函数：</p>
      <pre>
【bootstrap】- 子应用初始化时调用（只调用一次）
【mount】   - 子应用挂载时调用（每次切换都会调用）
【unmount】  - 子应用卸载时调用（每次切换都会调用）
【update】   - 子应用更新时调用（可选）</pre>
    </div>

    <div class="section">
      <h3>通信机制</h3>
      <p>主应用和子应用之间可以通过以下方式通信：</p>
      <pre>
// 1. props 传递（推荐）
renderWithQiankun({
  mount(props) {
    props.onGlobalStateChange()  // 监听全局状态
    props.setGlobalState()       // 设置全局状态
  }
})

// 2. 事件通信
window.parent.postMessage()
window.addEventListener('message')</pre>
    </div>
  </div>
</template>

<style scoped>
.about h2 { color: #667eea; margin-bottom: 1.5rem; }
.section { background: white; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem; }
.section h3 { color: #667eea; margin-bottom: 1rem; }
.section p { color: #555; line-height: 1.8; }
.section ul { list-style: none; padding: 0; }
.section li { padding: 0.75rem 0; border-bottom: 1px solid #f0f0f0; color: #555; }
.section li:last-child { border-bottom: none; }
.concept-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.concept { background: #f8f9ff; padding: 1rem; border-radius: 8px; }
.concept h4 { color: #667eea; margin-bottom: 0.5rem; }
.concept p { color: #666; font-size: 0.9rem; margin: 0; }
.section pre { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 8px; overflow-x: auto; line-height: 1.6; }
</style>
