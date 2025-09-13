<template>
  <div class="teacher-course-list">
    <h2>我的课程</h2>
    <div class="course-card" v-for="course in courses" :key="course.id">
      <h3>{{ course.name }}</h3>
      <p>课程描述：{{ course.description }}</p>
      <button @click="goToQuestions(course.id)">题库管理</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { teacherAPI } from '@/api'

const router = useRouter()
const courses = ref([])

onMounted(async () => {
  try {
    const response = await teacherAPI.getCourses()
    courses.value = response.data
  } catch (error) {
    alert('获取课程列表失败：' + (error.response?.data?.message || error.message))
  }
})

const goToQuestions = (courseId) => {
  router.push({ path: '/teacher/questions', query: { courseId } })
}
</script>

<style scoped>
.teacher-course-list {
  max-width: 800px;
  margin: 0 auto;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.course-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h3 {
  margin-bottom: 10px;
  color: #333;
}

button {
  padding: 8px 15px;
  background-color: #667eea;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover {
  background-color: #5a67d8;
}
</style>
