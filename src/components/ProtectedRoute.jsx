import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const auth = JSON.parse(localStorage.getItem('auth') || '{}')
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}
