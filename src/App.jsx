import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import { AdminRoute } from './components/AdminRoute.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { LoginPage, RegisterPage } from './pages/AuthPages.jsx'
import { EmployeesPage } from './pages/EmployeesPage.jsx'
import { AIChatPage } from './pages/AIChatPage.jsx'
import { AdminDashboardPage } from './pages/AdminDashboardPage.jsx'
import { UserManagementPage } from './pages/UserManagementPage.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/ai-chat" element={<AIChatPage />} />

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<UserManagementPage />} />
        </Route>

        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App