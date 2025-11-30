import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import { AlertModal } from '../components/ui/Modal'

const ForgotPassword = () => {
  const { resetPassword, error, clearError } = useAuthStore()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    clearError()

    try {
      await resetPassword(email)
      setShowSuccessModal(true)
      setEmail('')
    } catch {
      setShowErrorModal(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-linear-to-br from-zinc-900 via-zinc-950 to-black"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-700/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-600/10 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-zinc-900/95 backdrop-blur-xl rounded-3xl p-8 border border-zinc-800 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-linear-to-r from-white to-zinc-400 bg-clip-text text-transparent mb-2">
              Reset Password
            </h1>
            <p className="text-zinc-400">Enter your email to reset password</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-gray-300 text-black font-semibold py-3 rounded-xl hover:bg-zinc-200 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm text-zinc-400 hover:text-white transition"
            >
              Back to <span className="text-zinc-300 font-medium">Sign in</span>
            </Link>
          </div>
        </div>
      </motion.div>

      <AlertModal
        isOpen={showErrorModal}
        onClose={() => {
          setShowErrorModal(false)
          clearError()
        }}
        title="Error"
        message={error || 'Failed to send reset email'}
      />

      <AlertModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Email Sent"
        message="Check your email for password reset instructions"
      />
    </div>
  )
}

export default ForgotPassword

