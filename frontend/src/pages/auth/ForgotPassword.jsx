
import { Link } from 'react-router-dom'
import { CalendarDays, Mail, ArrowLeft } from 'lucide-react'

function ForgotPassword() {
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

          <h2 className="mt-6 text-2xl font-bold">
            Forgot Password?
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Don't worry! Enter your registered email address and
            we'll help you reset your password.
          </p>
        </div>

        {/* Email Form */}
        <form className="space-y-6">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#10131C] px-4 py-3">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your registered email"
                className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-violet-500 py-3 font-bold text-white transition hover:bg-violet-600"
          >
            Send OTP
          </button>

        </form>

        {/* Back to Login */}
        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        </div>

      </div>
    </div>
  )
}

export default ForgotPassword
