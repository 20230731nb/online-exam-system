<template>
  <div class="login-container">
    <div class="login-header">
      <h2>在线考试系统</h2>
    </div>
    <div class="login-form">
      <form @submit.prevent="handleLogin">
        <el-form :model="loginForm" label-width="80px" :rules="rules" ref="loginFormRef">
          <br />
          <el-form-item label="用户名">
            <el-input v-model="loginForm.username" placeholder="请输入用户名"></el-input>
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              type="password"
              v-model="loginForm.password"
              placeholder="请输入密码"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              :loading="loading"
              :disabled="loading"
              native-type="submit"
              @click="handleLogin"
              style="width: 100%"
            >
              {{ loading ? '登录中...' : '登录' }}</el-button
            >
          </el-form-item>
        </el-form>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const loginForm = ref({
  username: '',
  password: '',
})

const loading = ref(false)

const handleLogin = async () => {
  try {
    loading.value = true
    const loginData = {
      username: loginForm.value.username,
      password: loginForm.value.password,
    }

    console.log('发送登录数据:', loginData)

    const result = await authStore.login(loginData)
    console.log('登录结果:', result)

    if (result.success) {
      console.log('登录成功!')
      console.log('用户类型:', authStore.userType)
      console.log('是否是学生:', authStore.isStudent)
      console.log('是否是教师:', authStore.isTeacher)
      console.log('用户信息:', authStore.userInfo)

      ElMessage.success('登录成功！')

      if (authStore.isStudent) {
        console.log('跳转到学生页面')
        router.push('/student')
      } else if (authStore.isTeacher) {
        console.log('跳转到教师页面')
        router.push('/teacher')
      } else {
        console.log('未知用户类型，跳转到首页')
        router.push('/')
      }
    } else {
      ElMessage.error(result.message || '登录失败')
    }
  } catch (error) {
    console.error('登录异常:', error)
    ElMessage.error('登录失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  width: 90vw;

  display: flex;
  justify-content: center;
  align-items: center;
  height: 700px;
  border-radius: 2%;
  flex-direction: column;
  background-size: 100px 200px;
  background: linear-gradient(135deg, #ffe2cb 0%, #764ba2 100%);
}

.login-header {
  background-color: rgba(251, 255, 182, 0.8);
  padding: 10px 20px;
  border-radius: 20px;
  margin-top: 0%;
}

.system-title {
  font-size: 20px;
  color: #333;
}

.login-form {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20%;
  margin-top: 3%;
}
</style>
