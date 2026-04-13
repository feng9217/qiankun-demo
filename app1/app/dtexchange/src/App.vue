<template>
  <div class="subapp">
    <div class="header">
      <span class="badge">app1 - dtexchange</span>
      <h2>交易模块</h2>
    </div>

    <nav class="nav">
      <router-link to="/home">首页</router-link>
      <router-link to="/order">订单</router-link>
      <router-link to="/trade">交易</router-link>
    </nav>

    <div class="content">
      <router-view />
    </div>

    <div class="footer">
      <p>来自主应用: {{ mainMessage || '暂无消息' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mainMessage = ref('')

onMounted(() => {
  window.addEventListener('message', (event) => {
    if (event.data?.from === 'main-app') {
      mainMessage.value = event.data.content
    }
  })

  setTimeout(() => {
    window.parent.postMessage({
      from: 'dtexchange',
      content: 'dtexchange 子应用已就绪！'
    }, '*')
  }, 1000)
})
</script>

<style scoped>
.subapp { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(33, 150, 243, 0.15); }
.header { text-align: center; padding-bottom: 1rem; border-bottom: 3px solid #2196f3; }
.badge { background: #e3f2fd; color: #2196f3; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; }
.header h2 { color: #2196f3; margin: 0.5rem 0 0; }
.nav { display: flex; gap: 1rem; padding: 0.75rem; background: #f5f9ff; border-radius: 8px; margin: 1rem 0; }
.nav a { color: #2196f3; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; transition: all 0.2s; }
.nav a:hover, .nav a.router-link-active { background: #2196f3; color: white; }
.content { min-height: 200px; padding: 1rem; background: #fafafa; border-radius: 8px; margin-bottom: 1rem; }
.footer { padding: 0.75rem; background: #e3f2fd; border-radius: 6px; text-align: center; color: #2196f3; font-size: 0.9rem; }
</style>
