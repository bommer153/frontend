import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../Context/AuthContext'

function Login() {
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const navigate = useNavigate()
  const { login, error } = useAuth()
  const [localError, setLocalError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError(null)
    
    const data = {
      email: emailRef.current.value,
      password: passwordRef.current.value,      
    }
    
    const result = await login(data.email, data.password)
    
    if (result.success) {
      navigate('/')
    } else {
      setLocalError(result.error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white p-8 rounded border border-gray-200">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm mb-1">
              Email
            </label>
            <input
              ref={emailRef}
              id="email"
              type="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm mb-1">
              Password
            </label>
            <input
              ref={passwordRef}
              id="password"
              type="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>

          {(error || localError) && (
            <div className="text-red-600 text-sm">
              {error || localError}
            </div>
          )}         

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

