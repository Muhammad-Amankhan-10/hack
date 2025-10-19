import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginRegister from '../components/auth/LoginRegister'
import { useAuth } from '../hooks/authContext'

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/dashboard')
    }
  }, [isLoggedIn, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-health-green/10 to-health-blue/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-health-green rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            HealthMate
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sehat ka Smart Dost - Apni Reports Safe Rakho
          </p>
        </div>

        <LoginRegister 
          isLogin={isLogin} 
          onToggleMode={() => setIsLogin(!isLogin)}
        />
      </div>
    </div>
  )
}

export default LoginPage