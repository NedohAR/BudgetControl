import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AccountManager from '../account/AccountManager'
import { useAuthStore } from '../../store/authStore'

interface BudgetTitleProps {
  openPopup?: 'accounts' | 'budgets' | 'goals' | null
  onOpenPopupChange?: (popup: 'accounts' | 'budgets' | 'goals' | null) => void
}

const BudgetTitle = ({
  openPopup,
  onOpenPopupChange,
}: BudgetTitleProps = {}) => {
  const navigate = useNavigate()
  const { logout, user } = useAuthStore()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <div className="flex items-center justify-between mb-12">
      <div>
        <motion.h1
          className="text-5xl font-bold bg-linear-to-r from-white to-zinc-400 bg-clip-text text-transparent  leading-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Budget Control
        </motion.h1>
        <motion.p
          className="text-zinc-500"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          Manage your finances smartly
        </motion.p>
        {user && (
          <motion.p
            className="text-xs text-zinc-600 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            {user.email}
          </motion.p>
        )}
      </div>
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <AccountManager
          isOpen={openPopup === 'accounts'}
          onOpenChange={(isOpen) =>
            onOpenPopupChange?.(isOpen ? 'accounts' : null)
          }
          onOpen={() => onOpenPopupChange?.('accounts')}
        />
        <motion.button
          onClick={handleLogout}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-300 hover:text-white transition-all text-sm flex items-center gap-2"
          title="Sign Out"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
            />
          </svg>
          Sign Out
        </motion.button>
      </motion.div>
    </div>
  )
}

export default BudgetTitle
