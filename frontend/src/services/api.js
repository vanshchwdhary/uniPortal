import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL,
  timeout: 15000,
})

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

export const authApi = {
  login: async ({ identifier, password }) => {
    const res = await api.post('/auth/login', { identifier, password })
    return res.data
  },
  register: async (payload) => {
    const res = await api.post('/auth/register', payload)
    return res.data
  },
}

export const studentApi = {
  profile: async () => {
    const res = await api.get('/student/profile')
    return res.data
  },
  courses: async () => {
    const res = await api.get('/student/courses')
    return res.data
  },
  attendance: async () => {
    const res = await api.get('/student/attendance')
    return res.data
  },
}

export const announcementApi = {
  list: async () => {
    const res = await api.get('/announcements')
    return res.data
  },
}

export default api

