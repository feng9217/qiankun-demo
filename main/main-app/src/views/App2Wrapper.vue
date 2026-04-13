<template>
  <div class="app-wrapper">
    <h2>应用2 (app2)</h2>
    <p>包含 xxx 子项目</p>

    <div class="container-info">
      <p>当前子项目: <strong>xxx</strong></p>
      <p>挂载容器: <code>#xxx-container</code></p>
    </div>

    <div class="subapp-area">
      <div id="xxx-container" class="subapp-container"></div>
    </div>
  </div>
</template>

<style scoped>
.app-wrapper { background: white; padding: 1.5rem; border-radius: 10px; }
.app-wrapper h2 { color: #667eea; margin-bottom: 0.5rem; }
.app-wrapper > p { color: #666; margin-bottom: 1.5rem; }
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
