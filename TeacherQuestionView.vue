<template>
  <div class="teacher-question">
    <h2>{{ courseName }}</h2>
    <button @click="showAddQuestion = true">添加题目</button>
    <div v-if="showAddQuestion" class="add-question-modal">
      <h3>添加题目</h3>
      <div class="form-group">
        <label>题目内容：</label>
        <input type="text" v-model="newQuestion.content" />
      </div>
      <div class="form-group">
        <label>题目类型（如 singleChoice）：</label>
        <input type="text" v-model="newQuestion.type" />
      </div>
      <div class="form-group">
        <label>选项（逗号分隔）：</label>
        <input type="text" v-model="newQuestion.optionsStr" />
      </div>
      <button @click="addQuestion">确认添加</button>
      <button @click="showAddQuestion = false">取消</button>
    </div>
    <div class="question-list">
      <div class="question-item" v-for="(question, index) in questions" :key="question.id">
        <h3>问题 {{ index + 1 }}：{{ question.content }}</h3>
        <div v-if="question.type === 'singleChoice'">
          <div v-for="(option, optIndex) in question.options" :key="optIndex">
            <span>{{ option }}</span>
          </div>
        </div>
        <button @click="deleteQuestion(question.id)">删除</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { teacherAPI } from '@/api'

const route = useRoute()
const courseId = route.query.courseId
const courseName = ref('')
const questions = ref([])
const showAddQuestion = ref(false)
const newQuestion = ref({
  content: '',
  type: '',
  optionsStr: '',
})

onMounted(async () => {
  try {
    const response = await teacherAPI.getQuestions(courseId)
    courseName.value = response.data.courseName
    questions.value = response.data.questions
  } catch (error) {
    alert('获取题目失败：' + (error.response?.data?.message || error.message))
  }
})

const addQuestion = async () => {
  try {
    const questionData = {
      ...newQuestion.value,
      options: newQuestion.value.optionsStr.split(',').map((option) => option.trim()),
      courseId,
    }
    await teacherAPI.addQuestion(questionData)
    showAddQuestion.value = false

    const response = await teacherAPI.getQuestions(courseId)
    questions.value = response.data.questions
    newQuestion.value = {
      content: '',
      type: '',
      optionsStr: '',
    }
  } catch (error) {
    alert('添加题目失败：' + (error.response?.data?.message || error.message))
  }
}

const deleteQuestion = async (questionId) => {
  try {
    questions.value = questions.value.filter((question) => question.id !== questionId)
  } catch (error) {
    alert('删除题目失败：' + (error.response?.data?.message || error.message))
  }
}
</script>

<style scoped>
.teacher-question {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

button {
  padding: 8px 15px;
  background-color: #667eea;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
  margin-bottom: 15px;
}

button:hover {
  background-color: #5a67d8;
}

.add-question-modal {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  background-color: #fff;
}

.form-group {
  margin-bottom: 10px;
}

label {
  display: inline-block;
  width: 100px;
  margin-right: 10px;
}

input {
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.question-list {
  margin-top: 20px;
}

.question-item {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  background-color: #fff;
}
</style>
