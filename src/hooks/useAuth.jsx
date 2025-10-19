import React, { useState, useEffect } from 'react'
import { AuthContext } from './authContext'

// Auth Provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('healthmate_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsLoggedIn(true)
      } catch (error) {
        console.error('Error parsing saved user:', error)
        localStorage.removeItem('healthmate_user')
      }
    }
  }, [])

  const login = (email, password) => {
    return new Promise((resolve) => {
      setIsLoading(true)
      
      // Simulate API call
      setTimeout(() => {
        if (email && password) {
          const userData = { 
            email, 
            name: email.split('@')[0],
            id: Date.now().toString()
          }
          
          setUser(userData)
          setIsLoggedIn(true)
          localStorage.setItem('healthmate_user', JSON.stringify(userData))
          resolve({ success: true, user: userData })
        } else {
          resolve({ success: false, error: 'Email and password are required' })
        }
        setIsLoading(false)
      }, 1000)
    })
  }

  const register = (email, password) => {
    return new Promise((resolve) => {
      setIsLoading(true)
      
      // Simulate API call
      setTimeout(() => {
        if (email && password) {
          if (password.length < 6) {
            setIsLoading(false)
            resolve({ success: false, error: 'Password must be at least 6 characters' })
            return
          }
          
          const userData = { 
            email, 
            name: email.split('@')[0],
            id: Date.now().toString()
          }
          
          setUser(userData)
          setIsLoggedIn(true)
          localStorage.setItem('healthmate_user', JSON.stringify(userData))
          resolve({ success: true, user: userData })
        } else {
          resolve({ success: false, error: 'Email and password are required' })
        }
        setIsLoading(false)
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem('healthmate_user')
    return { success: true }
  }

  // Context value - ensure all required properties are included
  const value = {
    user,
    isLoggedIn,
    isLoading,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}