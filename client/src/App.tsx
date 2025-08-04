import { Routes, Route } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useEffect } from 'react'

// Layouts
import MainLayout from '@/layouts/MainLayout'
import AuthLayout from '@/layouts/AuthLayout'

// Pages
import HomePage from '@/pages/HomePage'
import CoursesPage from '@/pages/courses/CoursesPage'
import CourseDetailPage from '@/pages/courses/CourseDetailPage'
import BootcampPage from '@/pages/bootcamp/BootcampPage'
import BootcampDetailPage from '@/pages/bootcamp/BootcampDetailPage'
import MentoringPage from '@/pages/mentoring/MentoringPage'
import ForumPage from '@/pages/forum/ForumPage'
import ProfilePage from '@/pages/profile/ProfilePage'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import NotFoundPage from '@/pages/NotFoundPage'

// Protected Route Component
import ProtectedRoute from '@/components/ProtectedRoute'

function App() {
  const { initializeAuth } = useAuthStore()

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  return (
    <Routes>
      {/* Public Routes with Main Layout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:id" element={<CourseDetailPage />} />
        <Route path="bootcamp" element={<BootcampPage />} />
        <Route path="bootcamp/:id" element={<BootcampDetailPage />} />
        <Route path="mentoring" element={<MentoringPage />} />
        <Route path="forum" element={<ForumPage />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="profile" element={<ProfilePage />} />
        <Route path="dashboard" element={<div>Dashboard</div>} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App