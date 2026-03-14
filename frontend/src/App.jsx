import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'

const isAuthed = () => Boolean(localStorage.getItem('token'))

const Router =
  import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
    ? HashRouter
    : BrowserRouter

function Protected({ children }) {
  if (!isAuthed()) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={isAuthed() ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}
