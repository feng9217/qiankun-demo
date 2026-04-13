<template>
  <div class="main-app">
    <header class="header">
      <h1>Qiankun 微前端</h1>
      <nav class="nav">
        <router-link to="/home">首页</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </header>

    <main class="main-content">
      <router-view />

      <div class="microapp-section">
        <h2>子应用展示区</h2>
        <div class="app-switcher">
          <button
            v-for="app in microApps"
            :key="app.name"
            @click="activeApp = app.name"
            :class="{ active: activeApp === app.name }"
            :style="{ background: activeApp === app.name ? app.color : '#667eea' }"
          >
            {{ app.title }}
          </button>
        </div>
        <div id="subapp-container" class="subapp-container"></div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeApp = ref('subapp-vue')

const microApps = [
  { name: 'subapp-vue', title: 'Vue 子应用', color: '#42b983' }
]
</script>

<style scoped>
.main-app { min-height: 100vh; background: #f5f5f5; }
.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1.5rem 2rem; }
.header h1 { margin: 0; font-size: 1.5rem; }
.nav { display: flex; gap: 1.5rem; margin-top: 1rem; }
.nav a { color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; transition: background 0.2s; }
.nav a:hover, .nav a.router-link-active { background: rgba(255,255,255,0.2); }
.main-content { padding: 2rem; }
.microapp-section { background: white; border-radius: 12px; padding: 1.5rem; margin-top: 2rem; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
.microapp-section h2 { margin-bottom: 1rem; color: #333; }
.app-switcher { display: flex; gap: 1rem; margin-bottom: 1rem; }
.app-switcher button { padding: 0.75rem 1.5rem; border: none; border-radius: 6px; color: white; cursor: pointer; font-weight: 500; transition: all 0.2s; }
.app-switcher button:hover { transform: translateY(-1px); }
.subapp-container { min-height: 300px; border: 1px dashed #ddd; border-radius: 8px; padding: 1rem; }
</style>
