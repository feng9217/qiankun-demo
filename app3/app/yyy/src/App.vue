<template>
  <div class="subapp">
    <div class="header">
      <span class="badge">app3 - yyy</span>
      <h2>应用3 - yyy模块</h2>
    </div>
    <nav class="nav">
      <router-link to="/home">首页</router-link>
    </nav>
    <div class="content">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
const mainMessage = ref('')
onMounted(() => {
  window.addEventListener('message', (e) => {
    if (e.data?.from === 'main-app') mainMessage.value = e.data.content
  })
  window.parent.postMessage({ from: 'yyy', content: 'yyy 子应用已就绪！' }, '*')
})
</script>

<style scoped>
.subapp { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(255, 152, 0, 0.15); }
.header { text-align: center; padding-bottom: 1rem; border-bottom: 3px solid #ff9800; }
.badge { background: #fff3e0; color: #ff9800; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; }
.header h2 { color: #ff9800; margin: 0.5rem 0 0; }
.nav { display: flex; gap: 1rem; padding: 0.75rem; background: #fffbf0; border-radius: 8px; margin: 1rem 0; }
.nav a { color: #ff9800; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; }
.nav a:hover, .nav a.router-link-active { background: #ff9800; color: white; }
.content { min-height: 200px; padding: 1rem; background: #fafafa; border-radius: 8px; }
</style>
