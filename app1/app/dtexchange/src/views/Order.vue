<template>
  <div class="order">
    <h3>订单列表</h3>
    <div class="orders">
      <div v-for="order in orders" :key="order.id" class="order-item">
        <div class="order-info">
          <span class="order-id">订单号: {{ order.id }}</span>
          <span class="order-amount">¥ {{ order.amount }}</span>
        </div>
        <span :class="['status', order.status]">{{ order.statusText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const orders = ref([
  { id: 'ORD20240321001', amount: '1,280.00', status: 'success', statusText: '已完成' },
  { id: 'ORD20240321002', amount: '3,560.00', status: 'pending', statusText: '处理中' },
  { id: 'ORD20240321003', amount: '890.00', status: 'success', statusText: '已完成' },
  { id: 'ORD20240321004', amount: '12,300.00', status: 'failed', statusText: '已失败' }
])
</script>

<style scoped>
h3 { color: #2196f3; margin-bottom: 1rem; }
.orders { display: flex; flex-direction: column; gap: 0.75rem; }
.order-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #f5f9ff; border-radius: 8px; }
.order-info { display: flex; flex-direction: column; gap: 0.25rem; }
.order-id { font-weight: 500; color: #333; }
.order-amount { font-size: 1.1rem; font-weight: 600; color: #2196f3; }
.status { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem; }
.status.success { background: #e8f5e9; color: #4caf50; }
.status.pending { background: #fff8e1; color: #ffc107; }
.status.failed { background: #ffebee; color: #f44336; }
</style>
