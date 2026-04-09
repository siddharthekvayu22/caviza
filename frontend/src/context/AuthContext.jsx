import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // Load user on mount if token exists
  useEffect(() => {
    const token = localStorage.getItem('caviza_token')
    if (token) {
      authAPI.getMe()
        .then(data => setUser(data.user))
        .catch(() => localStorage.removeItem('caviza_token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const register = async (name, email, password) => {
    const data = await authAPI.register({ name, email, password })
    localStorage.setItem('caviza_token', data.token)
    setUser(data.user)
    toast.success(`Welcome, ${data.user.name}!`)
    return data.user
  }

  const login = async (email, password) => {
    const data = await authAPI.login({ email, password })
    localStorage.setItem('caviza_token', data.token)
    setUser(data.user)
    toast.success(`Welcome back, ${data.user.name}!`)
    return data.user
  }

  const logout = () => {
    localStorage.removeItem('caviza_token')
    setUser(null)
    toast.success('Logged out')
  }

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
