import { Navigate, Outlet } from 'react-router-dom'

export function AdminRoute() {
  const token = window.sessionStorage.getItem('pulseworks_token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  try {
    const payload = JSON.parse(
      window.atob(token.split('.')[1])
    )

    if (payload.role !== 'admin') {
      return <Navigate to="/employees" replace />
    }

    if (payload.exp && payload.exp * 1000 < Date.now()) {
      window.sessionStorage.removeItem('pulseworks_token')
      return <Navigate to="/login" replace />
    }

    return <Outlet />
  } catch {
    window.sessionStorage.removeItem('pulseworks_token')
    return <Navigate to="/login" replace />
  }
}