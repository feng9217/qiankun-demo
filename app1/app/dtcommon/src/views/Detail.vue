<template>
  <div class="detail">
    <h3>详情页面</h3>
    <p>公共模块的详情页面 - ID: {{ $route.params.id || 'N/A' }}</p>

    <div class="info-card">
      <h4>基本信息</h4>
      <div class="info-row">
        <span class="label">当前路径:</span>
        <span class="value">{{ $route.path }}</span>
      </div>
      <div class="info-row">
        <span class="label">运行环境:</span>
        <span class="value">{{ isPoweredByQiankun ? 'Qiankun 环境' : '独立运行' }}</span>
      </div>
      <div class="info-row">
        <span class="label">时间戳:</span>
        <span class="value">{{ timestamp }}</span>
      </div>
    </div>

    <button class="btn" @click="$router.back()">返回列表</button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const timestamp = ref(Date.now())

const isPoweredByQiankun = computed(() => {
  // @ts-ignore
  return window.__POWERED_BY_QIANKUN__
})
</script>

<style scoped>
.detail h3 { color: #4caf50; margin-bottom: 0.75rem; }
.info-card { background: #f5f9f5; padding: 1rem; border-radius: 8px; margin: 1rem 0; }
.info-card h4 { color: #4caf50; margin-bottom: 0.75rem; }
.info-row { display: flex; padding: 0.5rem 0; border-bottom: 1px solid #e0e0e0; }
.info-row:last-child { border-bottom: none; }
.label { color: #666; width: 100px; }
.value { color: #333; font-weight: 500; }
.btn { background: #4caf50; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer; margin-top: 1rem; }
.btn:hover { background: #388e3c; }
</style>
