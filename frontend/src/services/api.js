import axios from 'axios'
import { demoAnnouncements, demoCourses, demoStudent, wait } from './demoData.js'

const envTrue = (value) => {
  const v = String(value || '').toLowerCase()
  return v === 'true' || v === '1' || v === 'yes'
}

const demoMode = envTrue(import.meta.env.VITE_DEMO_MODE)

const baseURL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:5001/api')

const api = axios.create({
  baseURL,
  timeout: 15000,
})

if (!demoMode) {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })

  api.interceptors.response.use(
    (res) => res,
    (error) => {
      const status = error?.response?.status
      if (status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('student')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }
      return Promise.reject(error)
    },
  )
}

const getStoredStudent = () => {
  try {
    const raw = localStorage.getItem('student')
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return demoStudent
}

export const authApi = {
  login: async ({ identifier, password }) => {
    if (demoMode) {
      await wait(300)
      if (!identifier || !password) {
        const err = new Error('identifier and password are required')
        err.response = { data: { message: err.message } }
        throw err
      }

      const raw = String(identifier).trim()
      const student = {
        ...demoStudent,
        email: raw.includes('@') ? raw.toLowerCase() : demoStudent.email,
        studentId: raw.includes('@') ? demoStudent.studentId : raw.toUpperCase(),
      }

      return { token: 'demo-token', student }
    }

    const res = await api.post('/auth/login', { identifier, password })
    return res.data
  },
  register: async (payload) => {
    if (demoMode) {
      await wait(300)
      const student = { ...demoStudent, ...(payload || {}) }
      return { token: 'demo-token', student }
    }

    const res = await api.post('/auth/register', payload)
    return res.data
  },
}

export const studentApi = {
  profile: async () => {
    if (demoMode) {
      await wait(200)
      return { student: getStoredStudent() }
    }

    const res = await api.get('/student/profile')
    return res.data
  },
  courses: async () => {
    if (demoMode) {
      await wait(200)
      return { courses: demoCourses }
    }

    const res = await api.get('/student/courses')
    return res.data
  },
  attendance: async () => {
    if (demoMode) {
      await wait(200)
      const attendance = demoCourses.map(({ subject, semester, attendance }) => ({
        subject,
        semester,
        attendance,
      }))
      const overallAttendance = attendance.length
        ? Math.round(
            (attendance.reduce((sum, c) => sum + (c.attendance || 0), 0) /
              attendance.length) *
              100,
          ) / 100
        : 0
      return { attendance, overallAttendance }
    }

    const res = await api.get('/student/attendance')
    return res.data
  },
}

export const announcementApi = {
  list: async () => {
    if (demoMode) {
      await wait(200)
      return { announcements: demoAnnouncements }
    }

    const res = await api.get('/announcements')
    return res.data
  },
}

export default api
