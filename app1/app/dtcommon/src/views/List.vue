<template>
  <div class="list">
    <h3>数据列表</h3>
    <p>公共模块的数据列表页面</p>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>名称</th>
            <th>类型</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.type }}</td>
            <td><span :class="['status', item.status]">{{ item.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const items = ref([
  { id: 1, name: '用户A', type: '管理员', status: 'active' },
  { id: 2, name: '用户B', type: '普通用户', status: 'active' },
  { id: 3, name: '用户C', type: '访客', status: 'inactive' },
  { id: 4, name: '字典1', type: '系统字典', status: 'active' },
  { id: 5, name: '字典2', type: '业务字典', status: 'active' }
])
</script>

<style scoped>
.list h3 { color: #4caf50; margin-bottom: 0.75rem; }
.table-wrapper { overflow-x: auto; margin-top: 1rem; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 0.75rem; text-align: left; border-bottom: 1px solid #e0e0e0; }
th { background: #f5f9f5; color: #4caf50; font-weight: 500; }
.status { padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.85rem; }
.status.active { background: #e8f5e9; color: #4caf50; }
.status.inactive { background: #ffebee; color: #f44336; }
</style>
