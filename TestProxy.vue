<template>
  <div class="test-proxy">
    <h3>代理配置测试</h3>
    <div class="test-buttons">
      <button @click="testRealAPI">测试真实API代理</button>
      <button @click="testMockAPI">测试Mock API代理</button>
      <button @click="checkEnv">检查环境配置</button>
    </div>
    <div class="result" v-if="result">
      <h4>测试结果:</h4>
      <pre>{{ result }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import request from '@/utils/request'
import { getEnvInfo } from '@/utils/env'

const result = ref(null)

const testRealAPI = async () => {
  try {
    const response = await request.get('/api/auth/test')
    result.value = {
      type: '真实API',
      status: '成功',
      data: response,
    }
  } catch (error) {
    result.value = {
      type: '真实API',
      status: '失败',
      error: error.message,
    }
  }
}

const testMockAPI = async () => {
  try {
    // 测试代理到Mock
    const response = await request.get('/mock/auth/login')
    result.value = {
      type: 'Mock API',
      status: '成功',
      data: response,
    }
  } catch (error) {
    result.value = {
      type: 'Mock API',
      status: '失败',
      error: error.message,
    }
  }
}

const checkEnv = () => {
  result.value = {
    type: '环境配置',
    data: getEnvInfo(),
  }
}
</script>

<style scoped>
.test-proxy {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin: 20px 0;
}

.test-buttons {
  display: flex;
  gap: 10px;
  margin: 15px 0;
}

button {
  padding: 10px 15px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #0056b3;
}

.result {
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 4px;
}

pre {
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
