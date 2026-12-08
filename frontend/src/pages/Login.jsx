
import { useState } from 'react'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto text-3xl mb-4">
            🛰️
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            ORBITGUARD
          </h1>

          <p className="text-slate-500 mt-2 text-sm">
            Secure Satellite Operations Platform
          </p>
        </div>

        {/* Welcome */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-800">
            Welcome Back
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Sign in to access your satellite control dashboard.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={(e) => e.preventDefault()}>

          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-blue-600"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-xs text-slate-400 mt-8">
          ORBITGUARD © 2026
          <br />
          Secure Satellite Operations & Management
        </p>

      </div>
    </div>
  )
}

export default Login