<template>
  <div class="about">
    <h2>关于 Qiankun</h2>

    <div class="section">
      <h3>为什么选择 Qiankun？</h3>
      <ul>
        <li>📦 开箱即用 - 提供完整的微前端解决方案</li>
        <li>🔒 安全隔离 - JS 和 CSS 自动隔离</li>
        <li>⚡ 性能优化 - 支持预加载和并行加载</li>
        <li>🎯 简单 API - 容易学习和使用</li>
        <li>🌐 广泛兼容 - 支持 Vue、React、Angular 等框架</li>
      </ul>
    </div>

    <div class="section">
      <h3>快速开始</h3>
      <pre class="code">
# 1. 安装 qiankun
npm install qiankun

# 2. 注册子应用
import { registerMicroApps, start } from 'qiankun'

registerMicroApps([
  {
    name: 'vue-subapp',
    entry: '//localhost:5001',
    container: '#subapp',
    activeRule: '/vue'
  }
])

start()

# 3. 子应用导出生命周期
export function mount(props) {
  render(props.container)
}

export function unmount() {
  instance.$destroy()
}</pre>
    </div>

    <div class="section">
      <h3>主应用配置</h3>
      <pre class="code">
start({
  prefetch: 'all',        // 预加载策略
  singular: true,         // 是否单例模式
  sandbox: true            // 是否启用沙箱
})</pre>
    </div>
  </div>
</template>

<style scoped>
.about h2 { color: #667eea; margin-bottom: 1.5rem; }
.section { background: white; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem; }
.section h3 { color: #333; margin-bottom: 1rem; }
.section ul { list-style: none; padding: 0; }
.section li { padding: 0.75rem 0; border-bottom: 1px solid #f0f0f0; color: #555; }
.section li:last-child { border-bottom: none; }
.code { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 8px; overflow-x: auto; font-family: 'Monaco', 'Menlo', monospace; font-size: 0.85rem; line-height: 1.6; }
</style>
