<template>
  <div class="home">
    <div class="hero">
      <h1>欢迎使用在线考试系统</h1>
      <br />
      <p>好好考试，天天开心</p>
      <br />
      <div class="actions">
        <button @click="goToLogin" v-if="!authStore.isLoggedIn">立即登录</button>
        <button @click="goToDashboard" v-else>
          进入{{ authStore.isStudent ? '学生' : '教师' }}中心
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const goToLogin = () => {
  router.push('/login')
}

const goToDashboard = () => {
  router.push(authStore.isStudent ? '/student' : '/teacher')
}
</script>

<style scoped>
.home {
  padding: 0rem;
}

.hero {
  text-align: center;
  max-width: 800px;
  margin: 5px auto;
}

h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  color: #5f4848;
  margin-top: 6%;
}

p {
  font-size: 2rem;
  color: #666;
  margin-bottom: 2rem;
}

button {
  padding: 0.8rem 2rem;
  font-size: 1rem;
  background-color: #55a2e1;
  color: rgb(0, 0, 0);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 2%;
}

button:hover {
  background-color: #43a5fa;
}
</style>
