import { motion } from 'framer-motion'

interface StatisticsHeaderProps {
  onClose?: () => void
}

const StatisticsHeader = ({ onClose }: StatisticsHeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-2">
      <div>
        <h3 className="text-2xl font-bold text-white mb-1">
          Statistics and Analytics
        </h3>
        <p className="text-sm text-zinc-400">
          Track your financial performance over time
        </p>
      </div>
      {onClose && (
        <motion.button
          onClick={onClose}
          whileTap={{ scale: 0.95 }}
          className="p-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-400 hover:text-white transition-all"
          title="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </motion.button>
      )}
    </div>
  )
}

export default StatisticsHeader

