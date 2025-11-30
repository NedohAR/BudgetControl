import { motion } from 'framer-motion'
import { type BudgetStatus } from '../../utils/budgetCalculations'
import { formatCurrency } from '../../utils/currency'

interface BudgetWarningProps {
  statuses: BudgetStatus[]
  type: 'exceeded' | 'nearLimit'
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const BudgetWarning = ({
  statuses,
  type,
  selectedCurrency,
  exchangeRates,
}: BudgetWarningProps) => {
  if (statuses.length === 0) return null

  const isExceeded = type === 'exceeded'
  const bgColor = isExceeded
    ? 'bg-red-500/10 border-red-500/30'
    : 'bg-yellow-500/10 border-yellow-500/30'
  const textColor = isExceeded
    ? 'text-red-400'
    : 'text-yellow-400'
  const itemTextColor = isExceeded
    ? 'text-red-300'
    : 'text-yellow-300'
  const title = isExceeded
    ? '⚠️ Budget Exceeded'
    : '⚠️ Near Budget Limit'

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`mb-4 p-3 ${bgColor} rounded-xl`}
    >
      <p className={`${textColor} text-sm font-semibold mb-2`}>{title}</p>
      <div className="space-y-1">
        {statuses.map((status) => (
          <p key={status.budget.id} className={`text-xs ${itemTextColor}`}>
            {isExceeded ? (
              <>
                {status.budget.category}:{' '}
                {formatCurrency(
                  Math.abs(status.remaining),
                  selectedCurrency,
                  exchangeRates
                )}{' '}
                over limit
              </>
            ) : (
              <>
                {status.budget.category}: {status.percentage.toFixed(0)}% used
                ({' '}
                {formatCurrency(
                  status.remaining,
                  selectedCurrency,
                  exchangeRates
                )}{' '}
                remaining)
              </>
            )}
          </p>
        ))}
      </div>
    </motion.div>
  )
}

export default BudgetWarning
