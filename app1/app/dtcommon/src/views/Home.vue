<template>
  <div class="home">
    <h3>公共模块首页</h3>
    <p>这是 dtcommon 公共模块的首页组件。</p>

    <div class="features">
      <div class="feature">
        <h4>用户管理</h4>
        <p>统一管理系统用户、权限等功能</p>
      </div>
      <div class="feature">
        <h4>数据字典</h4>
        <p>管理系统中使用的各类字典数据</p>
      </div>
      <div class="feature">
        <h4>公共组件</h4>
        <p>提供可复用的 Vue 组件库</p>
      </div>
    </div>

    <div class="info">
      <h4>当前路由信息</h4>
      <p>路径: <code>{{ $route.path }}</code></p>
      <p>模式: <code>{{ isPoweredByQiankun ? 'Qiankun 环境' : '独立运行' }}</code></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

// 【关键】判断是否在 qiankun 环境下运行
const isPoweredByQiankun = computed(() => {
  // @ts-ignore
  return window.__POWERED_BY_QIANKUN__
})
</script>

<style scoped>
h3 { color: #4caf50; margin-bottom: 0.75rem; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1rem 0; }
.feature { background: #e8f5e9; padding: 1rem; border-radius: 8px; border-left: 3px solid #4caf50; }
.feature h4 { color: #4caf50; margin-bottom: 0.5rem; font-size: 0.95rem; }
.feature p { color: #666; font-size: 0.85rem; margin: 0; }
.info { background: #f5f9f5; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
.info h4 { color: #4caf50; margin-bottom: 0.5rem; }
.info p { color: #555; margin: 0.25rem 0; font-size: 0.9rem; }
.info code { background: #e8f5e9; color: #4caf50; padding: 0.2rem 0.5rem; border-radius: 4px; }
</style>
