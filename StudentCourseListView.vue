<template>
  <div class="student-course-list">
    <el-page-header @back="goBack" title="返回首页">
      <template #content>
        <span class="page-title">我的课程</span>
      </template>
    </el-page-header>

    <el-row :gutter="20" class="course-list">
      <el-col :span="8" v-for="course in courses" :key="course.id">
        <el-card class="course-card" :body-style="{ padding: '20px' }">
          <template #header>
            <div class="card-header">
              <h3>{{ course.name }}</h3>
              <el-tag :type="course.examStatus === 'completed' ? 'success' : 'warning'">
                {{ course.examStatus === 'completed' ? '已完成' : '未考试' }}
              </el-tag>
            </div>
          </template>

          <div class="course-info">
            <p>
              <el-icon><Document /></el-icon> 课程描述：{{ course.description }}
            </p>

            <div v-if="course.examStatus === 'completed'" class="exam-result">
              <el-alert
                :title="`已考分数：${course.score}分`"
                type="success"
                :closable="false"
                show-icon
              />
              <el-button
                v-if="course.canReExam"
                type="primary"
                @click="reExam(course.id)"
                :icon="RefreshRight"
              >
                重考
              </el-button>
            </div>

            <el-button v-else type="primary" @click="goToExam(course.id)" :icon="Right">
              进入考试
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { Document, RefreshRight, Right } from '@element-plus/icons-vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { studentAPI } from '@/api'

const router = useRouter()
const courses = ref([])

onMounted(async () => {
  try {
    const response = await studentAPI.getCourses()
    courses.value = response.data
  } catch (error) {
    alert('获取课程列表失败：' + (error.response?.data?.message || error.message))
  }
})

const goToExam = (courseId) => {
  router.push({ path: '/student/exam', query: { courseId } })
}

const reExam = (courseId) => {
  router.push({ path: '/student/exam', query: { courseId, reExam: true } })
}
</script>

<style scoped>
.student-course-list {
  padding: 20px;
}

.page-title {
  font-size: 18px;
  font-weight: bold;
}

.course-list {
  margin-top: 20px;
}

.course-card {
  margin-bottom: 20px;
  transition: all 0.3s;
}

.course-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  font-size: 16px;
}

.course-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.exam-result {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

p {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
}
</style>
