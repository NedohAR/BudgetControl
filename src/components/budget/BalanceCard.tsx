import { motion } from 'framer-motion'
import { formatCurrency } from '../../utils/currency'

interface BalanceCardProps {
  label: string
  amount: number
  prefix?: string
  selectedCurrency: string
  exchangeRates: Record<string, number>
  delay?: number
  xOffset?: number
}

const BalanceCard = ({
  label,
  amount,
  prefix = '',
  selectedCurrency,
  exchangeRates,
  delay = 0,
  xOffset = 0,
}: BalanceCardProps) => {
  return (
    <motion.div
      className="bg-zinc-900/50 rounded-2xl p-4 border border-zinc-800"
      initial={{ opacity: 0, x: xOffset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <p className="text-zinc-500 text-xs mb-1">{label}</p>
      <p className="text-2xl font-semibold text-zinc-200">
        {prefix}
        {formatCurrency(amount, selectedCurrency, exchangeRates)}
      </p>
    </motion.div>
  )
}

export default BalanceCard
