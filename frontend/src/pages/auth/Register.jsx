
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CalendarDays,
} from 'lucide-react'

function Register() {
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
            Create your account and start exploring events.
          </p>
        </div>

        {/* Registration Form */}
        <form className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#10131C] px-4 py-3">
              <User size={19} className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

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
                placeholder="Create a password"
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

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#10131C] px-4 py-3">
              <Lock size={19} className="text-gray-400" />

              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm text-gray-400">
            <input type="checkbox" className="mt-1 accent-violet-500" />
            I agree to the Terms & Conditions and Privacy Policy.
          </label>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-violet-500 py-3 font-bold text-white transition hover:bg-violet-600"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet-400 hover:text-violet-300">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Register
