<template>
  <div class="app-wrapper">
    <h2>应用1 (app1)</h2>
    <p>包含 dtcommon 和 dtexchange 两个子项目</p>

    <div class="sub-nav">
      <button
        v-for="item in subItems"
        :key="item.path"
        :class="{ active: currentSub === item.id }"
        @click="switchSub(item)"
      >
        {{ item.name }}
      </button>
    </div>

    <div class="container-info">
      <p>当前子项目: <strong>{{ currentSubName }}</strong></p>
      <p>挂载容器: <code>#{{ currentContainer }}</code></p>
      <p>说明: 点击上方按钮切换子项目，对应的子应用会被加载到对应容器中</p>
    </div>

    <!-- 【关键】子应用将挂载在这些容器中 -->
    <div class="subapp-area">
      <div :id="currentContainer" class="subapp-container"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const subItems = [
  { id: 'dtcommon', name: '公共模块 (dtcommon)', container: 'dtcommon-container', path: '/app1/dtcommon' },
  { id: 'dtexchange', name: '交易模块 (dtexchange)', container: 'dtexchange-container', path: '/app1/dtexchange' }
]

const currentSub = computed(() => route.params.page as string || 'dtcommon')

const currentSubName = computed(() => {
  const item = subItems.find(s => s.id === currentSub.value)
  return item?.name || '未知'
})

const currentContainer = computed(() => {
  const item = subItems.find(s => s.id === currentSub.value)
  return item?.container || 'dtcommon-container'
})

const switchSub = (item: typeof subItems[0]) => {
  router.push(item.path)
}
</script>

<style scoped>
.app-wrapper { background: white; padding: 1.5rem; border-radius: 10px; }
.app-wrapper h2 { color: #667eea; margin-bottom: 0.5rem; }
.app-wrapper > p { color: #666; margin-bottom: 1.5rem; }
.sub-nav { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
.sub-nav button {
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 6px;
  background: #f0f0f0;
  color: #666;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}
.sub-nav button:hover { background: #e0e0e0; }
.sub-nav button.active { background: #667eea; color: white; }
.container-info { background: #f8f9ff; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; }
.container-info p { color: #555; margin-bottom: 0.5rem; }
.container-info code { background: #e8f0fe; color: #667eea; padding: 0.2rem 0.5rem; border-radius: 4px; }
.subapp-area { min-height: 400px; }
.subapp-container {
  min-height: 400px;
  border: 2px dashed #667eea;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  background: #fafafa;
}
</style>
