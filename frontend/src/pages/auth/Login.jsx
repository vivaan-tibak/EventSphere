
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, CalendarDays, Mail, Lock } from 'lucide-react'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#10131C] px-6 py-12 text-white">

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1B2232] p-8 shadow-2xl">

        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <CalendarDays size={42} className="text-violet-400" />
          </div>

          <h1 className="text-3xl font-extrabold">
            Event<span className="text-violet-400">Sphere</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Welcome back! Please login to your account.
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-6">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#10131C] px-4 py-3">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#10131C] px-4 py-3">
              <Lock size={19} className="text-gray-400" />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Remember Me and Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-400">
              <input type="checkbox" className="accent-violet-500" />
              Remember me
            </label>

            <Link to="/forgot-password" className="text-violet-400 hover:text-violet-300">
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-violet-500 py-3 font-bold text-white transition hover:bg-violet-600"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-violet-400 hover:text-violet-300">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login
