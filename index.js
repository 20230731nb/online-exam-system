import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/student',
    name: 'Student',
    component: () => import('@/views/StudentCourseListView.vue'),
    meta: {
      requiresAuth: true,
      role: 'student',
    },
  },
  {
    path: '/student/exam',
    name: 'StudentExam',
    component: () => import('@/views/StudentExamView.vue'),
    meta: {
      requiresAuth: true,
      role: 'student',
    },
  },
  {
    path: '/teacher',
    name: 'Teacher',
    component: () => import('@/views/TeacherCourseListView.vue'),
    meta: {
      requiresAuth: true,
      role: 'teacher',
    },
  },
  {
    path: '/teacher/questions',
    name: 'TeacherQuestions',
    component: () => import('@/views/TeacherQuestionView.vue'),
    meta: {
      requiresAuth: true,
      role: 'teacher',
    },
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
  const { useAuthStore } = await import('@/stores/auth')
  const authStore = useAuthStore()

  console.log('=== 路由守卫调试 ===')
  console.log('前往页面:', to.path)
  console.log('Token存在:', !!authStore.token)
  console.log('isLoggedIn:', authStore.isLoggedIn)
  console.log('isStudent:', authStore.isStudent)
  console.log('isTeacher:', authStore.isTeacher)

  if (to.meta.requiresAuth) {
    if (!authStore.isLoggedIn) {
      console.log('未登录，跳转到登录页')
      next('/login')
      return
    } else {
      if (to.meta.role === 'student' && !authStore.isStudent) {
        console.log('需要学生权限，但当前不是学生')
        next('/student')
        return
      } else if (to.meta.role === 'teacher' && !authStore.isTeacher) {
        console.log('需要教师权限，但当前不是教师')
        next('/teacher')
        return
      } else {
        console.log('权限通过，允许访问')
        next()
        return
      }
    }
  } else {
    if (to.name === 'Login' && authStore.isLoggedIn) {
      console.log('已登录访问登录页，跳转到仪表板')
      if (authStore.isStudent) {
        next('/student')
      } else if (authStore.isTeacher) {
        next('/teacher')
      } else {
        next('/')
      }
      return
    } else {
      console.log('允许访问公开页面')
      next()
      return
    }
  }
})

export default router
