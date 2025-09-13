<template>
  <div class="student-exam">
    <h2>{{ courseName }}</h2>
    <div v-if="loading">加载中...</div>
    <div v-else>
      <div class="question" v-for="(question, index) in questions" :key="question.id">
        <h3>问题 {{ index + 1 }}：{{ question.content }}</h3>
        <div v-if="question.type === 'singleChoice'">
          <div v-for="(option, optIndex) in question.options" :key="optIndex">
            <input
              type="radio"
              :id="`q${index}o${optIndex}`"
              :name="`q${index}`"
              :value="optIndex"
              v-model="userAnswers[index]"
            />
            <label :for="`q${index}o${optIndex}`">{{ option }}</label>
          </div>
        </div>
      </div>
      <button @click="submitExam">提交试卷</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { studentAPI } from '@/api'

const router = useRouter()
const route = useRoute()
const courseId = route.query.courseId
const isReExam = route.query.reExam === 'true'
const courseName = ref('')
const questions = ref([])
const userAnswers = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await studentAPI.getExam(courseId)
    courseName.value = response.data.courseName
    questions.value = response.data.questions

    userAnswers.value = Array.from(questions.value.length).fill(null)
    loading.value = false
  } catch (error) {
    alert('获取考试题目失败：' + (error.response?.data?.message || error.message))
    loading.value = false
  }
})

const submitExam = async () => {
  try {
    const submitData = {
      courseId,
      answers: userAnswers.value,
      isReExam,
    }
    const response = await studentAPI.submitExam(submitData)
    alert(`提交成功，分数：${response.data.score}`)
    router.push('/student/courses')
  } catch (error) {
    alert('提交试卷失败：' + (error.response?.data?.message || error.message))
  }
}
</script>

<style scoped>
.student-exam {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.question {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  background-color: #fff;
}

h3 {
  margin-bottom: 10px;
  color: #333;
}

input {
  margin-right: 5px;
}

button {
  padding: 10px 20px;
  background-color: #667eea;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: block;
  margin: 20px auto 0;
}

button:hover {
  background-color: #5a67d8;
}
</style>
