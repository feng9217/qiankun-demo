<template>
  <div class="trade">
    <h3>发起交易</h3>

    <div class="trade-form">
      <div class="form-group">
        <label>交易类型</label>
        <select v-model="form.type">
          <option value="buy">买入</option>
          <option value="sell">卖出</option>
        </select>
      </div>

      <div class="form-group">
        <label>交易金额</label>
        <input type="number" v-model="form.amount" placeholder="请输入金额" />
      </div>

      <div class="form-group">
        <label>交易密码</label>
        <input type="password" v-model="form.password" placeholder="请输入交易密码" />
      </div>

      <button class="btn" @click="submitTrade">确认交易</button>
    </div>

    <div v-if="result" class="result" :class="result.status">
      {{ result.message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const form = reactive({
  type: 'buy',
  amount: '',
  password: ''
})

const result = ref<{ status: string; message: string } | null>(null)

const submitTrade = () => {
  if (!form.amount || !form.password) {
    result.value = { status: 'error', message: '请填写完整信息' }
    return
  }
  result.value = { status: 'success', message: `交易提交成功！金额: ¥${form.amount}` }
}
</script>

<style scoped>
h3 { color: #2196f3; margin-bottom: 1rem; }
.trade-form { display: flex; flex-direction: column; gap: 1rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { color: #666; font-weight: 500; }
.form-group input, .form-group select { padding: 0.75rem; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem; }
.btn { padding: 0.75rem; background: #2196f3; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 1rem; }
.btn:hover { background: #1976d2; }
.result { margin-top: 1rem; padding: 1rem; border-radius: 8px; text-align: center; }
.result.success { background: #e8f5e9; color: #4caf50; }
.result.error { background: #ffebee; color: #f44336; }
</style>
