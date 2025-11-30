import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import StatisticsPage from './pages/StatisticsPage'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ProtectedRoute from './components/account/ProtectedRoute'

export default function App() {
  return (
    <div className="min-h-screen text-white w-full relative">
      <div className="fixed inset-0 bg-linear-to-br from-zinc-900 via-zinc-950 to-black -z-10"></div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/statistics"
          element={
            <ProtectedRoute>
              <StatisticsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
