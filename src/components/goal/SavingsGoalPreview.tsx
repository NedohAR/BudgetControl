import { motion } from 'framer-motion'
import { type ISavingsGoal } from '../../store/savingsGoalStore'
import { formatCurrency } from '../../utils/currency'
import { getSavingsGoalProgress, getProgressColor } from '../../utils/savingsGoal'

interface SavingsGoalPreviewProps {
  goal: ISavingsGoal
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const SavingsGoalPreview = ({
  goal,
  selectedCurrency,
  exchangeRates,
}: SavingsGoalPreviewProps) => {
  const progress = getSavingsGoalProgress(goal)
  const progressColor = getProgressColor(progress)

  return (
    <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium text-white">{goal.title}</p>
        <p className="text-xs text-zinc-400">{progress.toFixed(0)}%</p>
      </div>
      <div className="w-full bg-zinc-800/50 rounded-full h-2 mb-1">
        <motion.div
          className={`h-2 rounded-full ${progressColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <p className="text-xs text-zinc-500">
        {formatCurrency(goal.currentAmount, selectedCurrency, exchangeRates)} /{' '}
        {formatCurrency(goal.targetAmount, selectedCurrency, exchangeRates)}
      </p>
    </div>
  )
}

export default SavingsGoalPreview
