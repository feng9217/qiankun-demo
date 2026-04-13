<template>
  <div class="subapp">
    <div class="header">
      <span class="badge">app2 - xxx</span>
      <h2>应用2 - xxx模块</h2>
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
  window.parent.postMessage({ from: 'xxx', content: 'xxx 子应用已就绪！' }, '*')
})
</script>

<style scoped>
.subapp { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(233, 30, 99, 0.15); }
.header { text-align: center; padding-bottom: 1rem; border-bottom: 3px solid #e91e63; }
.badge { background: #fce4ec; color: #e91e63; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; }
.header h2 { color: #e91e63; margin: 0.5rem 0 0; }
.nav { display: flex; gap: 1rem; padding: 0.75rem; background: #fdf0f5; border-radius: 8px; margin: 1rem 0; }
.nav a { color: #e91e63; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; }
.nav a:hover, .nav a.router-link-active { background: #e91e63; color: white; }
.content { min-height: 200px; padding: 1rem; background: #fafafa; border-radius: 8px; }
</style>
