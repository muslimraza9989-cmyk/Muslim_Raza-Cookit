import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('AuthProvider: Starting auth check...')
    let mounted = true
    // Set a timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      if (mounted) {
        console.log('AuthProvider: Timeout reached, setting loading to false')
        setLoading(false)
      }
    }, 3000) // Reduced to 3 seconds for faster initial render

    checkAuth().finally(() => {
      clearTimeout(timeout)
      if (mounted) {
        console.log('AuthProvider: Auth check complete, loading set to false')
      }
    })

    return () => {
      mounted = false
      clearTimeout(timeout)
    }
  }, [])

  const checkAuth = async () => {
    try {
      console.log('AuthProvider: Checking auth status...')
      const response = await api.get('/auth/me')
      if (response.data) {
        console.log('AuthProvider: User authenticated', response.data)
        setUser(response.data)
      } else {
        console.log('AuthProvider: No user data in response')
        setUser(null)
      }
    } catch (error) {
      // Silently fail - user is not authenticated
      // This is expected when user is not logged in
      console.log('AuthProvider: Not authenticated (expected if not logged in)', error.message)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      setUser(response.data)
      return { success: true, user: response.data }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (name, email, password, adminSecret) => {
    try {
      // register may include adminSecret when provided by the UI
      const payload = { name, email, password }
      if (adminSecret) payload.adminSecret = adminSecret
      const response = await api.post('/auth/register', payload)
      return { success: true, user: response.data }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
    }
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    checkAuth
  }

  console.log('AuthProvider: Rendering with loading=', loading, 'user=', user ? 'exists' : 'null')
  
  // Always render children - don't block UI while checking auth
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
