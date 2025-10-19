import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/authContext'

const LoginRegister = ({ isLogin, onToggleMode }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login, register, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!email || !password) {
      setError('Email aur password zaroori hain - Email and password are required')
      return
    }

    if (!isLogin && password.length < 6) {
      setError('Password kam az kam 6 characters ka hona chahiye - Password must be at least 6 characters')
      return
    }

    setError('')

    try {
      let result
      if (isLogin) {
        result = await login(email, password)
      } else {
        result = await register(email, password)
      }

      if (result && result.success) {
        // Navigation will happen automatically due to the useEffect in LoginPage
      } else if (result && result.error) {
        setError(result.error)
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <form className="space-y-6" onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address - Email Pata
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setError('')
            }}
            disabled={isLoading}
            className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green focus:z-10 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="apna@email.daalo"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password - Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            disabled={isLoading}
            className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green focus:z-10 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="••••••••"
          />
          {!isLogin && (
            <p className="mt-1 text-xs text-gray-500">Password kam az kam 6 characters ka hona chahiye</p>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-health-green hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-green transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {isLogin ? 'Logging in...' : 'Registering...'}
              </div>
            ) : (
              isLogin ? 'Login - Andar Aao' : 'Register - Hisa Bano'
            )}
          </button>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              setError('')
              onToggleMode()
            }}
            disabled={isLoading}
            className="text-health-blue hover:text-blue-500 text-sm font-medium disabled:opacity-50"
          >
            {isLogin 
              ? 'Naye hain? Register Karen - New? Register here' 
              : 'Pehle se account hai? Login Karen - Already have account? Login here'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginRegister