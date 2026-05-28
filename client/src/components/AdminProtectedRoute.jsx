import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const AdminProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return user.isAdmin ? children : <Navigate to="/" replace />
}

export default AdminProtectedRoute
