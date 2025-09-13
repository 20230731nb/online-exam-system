import request from '@/utils/request'

const mockData = {
  teacherInfo: {
    name: '张老师',
    teacherId: 'T1001',
    employeeId: '10086',
    department: '计算机学院',
    courses: [
      { id: 'C001', name: '高等数学', semester: '2024春季' },
      { id: 'C002', name: '线性代数', semester: '2024春季' },
      { id: 'C003', name: '概率论', semester: '2023秋季' },
    ],
  },

  questions: {
    C001: [
      {
        id: 'Q1',
        question: '1+1等于几？',
        options: ['1', '2', '3', '4'],
        correctAnswer: 1,
        score: 5,
        type: 'single_choice',
      },
      {
        id: 'Q2',
        question: '以下哪些是质数？',
        options: ['2', '4', '7', '9'],
        correctAnswer: [0, 2],
        score: 10,
        type: 'multiple_choice',
      },
    ],
    C002: [
      {
        id: 'Q1',
        question: '矩阵的秩表示什么？',
        options: ['行数', '列数', '线性无关的行数', '线性无关的列数'],
        correctAnswer: 3,
        score: 5,
        type: 'single_choice',
      },
    ],
  },

  examRecords: {
    C001: [
      {
        studentId: 'S2001',
        studentName: '李同学',
        score: 85,
        totalScore: 100,
        submitTime: '2024-03-20 10:30:00',
        timeSpent: '45分钟',
      },
      {
        studentId: 'S2002',
        studentName: '王同学',
        score: 92,
        totalScore: 100,
        submitTime: '2024-03-20 11:15:00',
        timeSpent: '50分钟',
      },
    ],
  },

  studentExamRecords: {
    S2001_C001: [
      {
        examId: 'E001',
        score: 85,
        totalScore: 100,
        submitTime: '2024-03-20 10:30:00',
        timeSpent: '45分钟',
      },
      {
        examId: 'E002',
        score: 78,
        totalScore: 100,
        submitTime: '2024-02-15 09:45:00',
        timeSpent: '40分钟',
      },
    ],
  },
}

const mockDelay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export const authAPI = {
  login: async (data) => {
    try {
      return await request.post('/auth/login', data)
    } catch {
      console.warn('使用模拟登录数据')
      await mockDelay(800)

      if (data.username === 'teacher' && data.password === '123456') {
        return {
          data: {
            token: 'mock-teacher-token-123456',
            userType: 'teacher',
            name: '张老师',
            id: 'T1001',
            username: 'teacher',
          },
          code: 200,
          message: '登录成功',
        }
      } else if (data.username === 'student' && data.password === '123456') {
        return {
          data: {
            token: 'mock-student-token-123456',
            userType: 'student',
            name: '李同学',
            id: 'S2001',
            username: 'student',
          },
          code: 200,
          message: '登录成功',
        }
      } else {
        return {
          code: 401,
          message: '用户名或密码错误',
          data: null,
        }
      }
    }
  },

  getProfile: async () => {
    try {
      return await request.get('/user/profile')
    } catch {
      console.warn('使用模拟用户信息数据')
      await mockDelay(300)
      return { data: mockData.teacherInfo }
    }
  },
}

export const teacherAPI = {
  getInfo: async () => {
    try {
      return await request.get('/teacher/info')
    } catch {
      console.warn('使用模拟教师信息数据')
      await mockDelay(500)
      return { data: mockData.teacherInfo }
    }
  },

  getCourseQuestions: async (courseId) => {
    try {
      return await request.get(`/teacher/course/${courseId}/questions`)
    } catch {
      console.warn(`使用模拟课程 ${courseId} 题目数据`)
      await mockDelay(400)
      return { data: mockData.questions[courseId] || [] }
    }
  },

  addQuestion: async (courseId, data) => {
    try {
      return await request.post(`/teacher/course/${courseId}/question`, data)
    } catch {
      console.warn('模拟添加题目成功')
      await mockDelay(600)
      const newQuestion = {
        id: `Q${Date.now()}`,
        ...data,
        score: data.score || 5,
      }
      if (!mockData.questions[courseId]) {
        mockData.questions[courseId] = []
      }
      mockData.questions[courseId].push(newQuestion)
      return { data: newQuestion, message: '题目添加成功' }
    }
  },

  updateQuestion: async (courseId, questionId, data) => {
    try {
      return await request.put(`/teacher/course/${courseId}/question/${questionId}`, data)
    } catch {
      console.warn('模拟更新题目成功')
      await mockDelay(500)
      const questions = mockData.questions[courseId] || []
      const index = questions.findIndex((q) => q.id === questionId)
      if (index !== -1) {
        questions[index] = { ...questions[index], ...data }
      }
      return { data: questions[index], message: '题目更新成功' }
    }
  },

  deleteQuestion: async (courseId, questionId) => {
    try {
      return await request.delete(`/teacher/course/${courseId}/question/${questionId}`)
    } catch {
      console.warn('模拟删除题目成功')
      await mockDelay(400)
      mockData.questions[courseId] = (mockData.questions[courseId] || []).filter(
        (q) => q.id !== questionId,
      )
      return { message: '题目删除成功' }
    }
  },

  getExamRecords: async (courseId) => {
    try {
      return await request.get(`/teacher/course/${courseId}/exam-records`)
    } catch {
      console.warn(`使用模拟课程 ${courseId} 考试记录数据`)
      await mockDelay(600)
      return { data: mockData.examRecords[courseId] || [] }
    }
  },

  getStudentExamRecords: async (studentId, courseId) => {
    try {
      return await request.get(`/teacher/student/${studentId}/course/${courseId}/exam-records`)
    } catch {
      console.warn(`使用模拟学生 ${studentId} 课程 ${courseId} 考试记录数据`)
      await mockDelay(500)
      const key = `${studentId}_${courseId}`
      return { data: mockData.studentExamRecords[key] || [] }
    }
  },

  getCourses: async () => {
    try {
      return await request.get('/teacher/courses')
    } catch {
      console.warn('使用模拟课程列表数据')
      await mockDelay(400)
      return { data: mockData.teacherInfo.courses }
    }
  },
}

export const studentAPI = {
  getCourses: async () => {
    try {
      return await request.get('/student/courses')
    } catch {
      console.warn('使用模拟学生课程数据')
      await mockDelay(500)
      return {
        data: [
          { id: 'C001', name: '高等数学', teacher: '张老师' },
          { id: 'C002', name: '线性代数', teacher: '王老师' },
        ],
      }
    }
  },

  getExam: async (courseId) => {
    try {
      return await request.get(`/student/exam/${courseId}`)
    } catch {
      console.warn('使用模拟考试数据')
      await mockDelay(800)
      return {
        data: {
          examId: `E${Date.now()}`,
          courseId,
          courseName: '高等数学',
          questions: mockData.questions[courseId] || [],
          timeLimit: 60,
          totalScore: 100,
        },
      }
    }
  },

  submitExam: async (data) => {
    try {
      return await request.post('/student/exam/submit', data)
    } catch {
      console.warn('模拟提交考试成功')
      await mockDelay(1000)
      return {
        data: {
          score: Math.floor(Math.random() * 40) + 60,
          totalScore: 100,
          correctCount: Math.floor(Math.random() * 15) + 5,
        },
        message: '考试提交成功',
      }
    }
  },
}
