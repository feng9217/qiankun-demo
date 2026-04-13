<template>
  <div class="subapp">
    <div class="header">
      <span class="badge">app1 - dtcommon</span>
      <h2>公共模块</h2>
    </div>

    <nav class="nav">
      <router-link to="/home">首页</router-link>
      <router-link to="/list">列表</router-link>
      <router-link to="/detail">详情</router-link>
    </nav>

    <div class="content">
      <router-view />
    </div>

    <div class="footer">
      <p>来自主应用: {{ mainMessage || '暂无消息' }}</p>
      <button class="btn" @click="sendToMain">发送消息给主应用</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mainMessage = ref('')

onMounted(() => {
  // 【关键】监听来自主应用的消息
  window.addEventListener('message', (event) => {
    console.log('[dtcommon] 收到消息:', event.data)
    if (event.data?.from === 'main-app') {
      mainMessage.value = event.data.content
    }
  })

  // 【关键】向主应用发送消息
  setTimeout(() => {
    window.parent.postMessage({
      from: 'dtcommon',
      content: 'dtcommon 子应用已就绪！',
      timestamp: Date.now()
    }, '*')
  }, 1000)
})

const sendToMain = () => {
  window.parent.postMessage({
    from: 'dtcommon',
    content: `点击了发送按钮 - ${Date.now()}`
  }, '*')
}
</script>

<style scoped>
.subapp { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(76, 175, 80, 0.15); }

.header { text-align: center; padding-bottom: 1rem; border-bottom: 3px solid #4caf50; }
.badge { background: #e8f5e9; color: #4caf50; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; }
.header h2 { color: #4caf50; margin: 0.5rem 0 0; }

.nav { display: flex; gap: 1rem; padding: 0.75rem; background: #f5f9f5; border-radius: 8px; margin: 1rem 0; }
.nav a { color: #4caf50; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; transition: all 0.2s; }
.nav a:hover, .nav a.router-link-active { background: #4caf50; color: white; }

.content { min-height: 200px; padding: 1rem; background: #fafafa; border-radius: 8px; margin-bottom: 1rem; }

.footer { padding: 0.75rem; background: #e8f5e9; border-radius: 6px; text-align: center; }
.footer p { color: #4caf50; margin-bottom: 0.75rem; }
.btn { background: #4caf50; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; }
.btn:hover { background: #388e3c; }
</style>
