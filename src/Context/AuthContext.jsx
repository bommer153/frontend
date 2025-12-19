import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState(null)

  //Check if user is authenticated
  useEffect(() => {  
    const auth = localStorage.getItem('isAuthenticated')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  //Login function
  const login = async (email, password) => {
    setError(null)
    
    try {
      const response = await api.post('/login', { email, password })
      
      setIsAuthenticated(true)
      localStorage.setItem('isAuthenticated', 'true')      

      // Store token and user_id from response
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
      }
      if (response.data.user_id) {
        localStorage.setItem('user_id', response.data.user_id)
      }
      
      return { success: true, data: response.data }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  //Logout function
  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('token')
    localStorage.removeItem('user_id')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext) 
}

