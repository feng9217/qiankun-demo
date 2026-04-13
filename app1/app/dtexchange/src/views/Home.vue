<template>
  <div class="home">
    <h3>交易模块首页</h3>
    <p>这是 dtexchange 交易模块的首页组件。</p>

    <div class="stats">
      <div class="stat">
        <span class="value">¥ 125,680</span>
        <span class="label">今日成交</span>
      </div>
      <div class="stat">
        <span class="value">328</span>
        <span class="label">订单数</span>
      </div>
      <div class="stat">
        <span class="value">98.5%</span>
        <span class="label">成功率</span>
      </div>
    </div>

    <div class="quick-actions">
      <button @click="$router.push('/order')">查看订单</button>
      <button @click="$router.push('/trade')">发起交易</button>
    </div>
  </div>
</template>

<style scoped>
h3 { color: #2196f3; margin-bottom: 0.75rem; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin: 1rem 0; }
.stat { background: #e3f2fd; padding: 1rem; border-radius: 8px; text-align: center; }
.stat .value { display: block; font-size: 1.5rem; font-weight: 600; color: #2196f3; }
.stat .label { display: block; font-size: 0.85rem; color: #666; margin-top: 0.25rem; }
.quick-actions { display: flex; gap: 1rem; margin-top: 1rem; }
.quick-actions button { flex: 1; padding: 0.75rem; background: #2196f3; color: white; border: none; border-radius: 6px; cursor: pointer; }
.quick-actions button:hover { background: #1976d2; }
</style>
