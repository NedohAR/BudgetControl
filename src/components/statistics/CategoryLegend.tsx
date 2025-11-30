import { motion } from 'framer-motion'
import { formatCurrency } from '../../utils/currency'
import type { CategoryData } from '../../utils/statistics'

interface CategoryLegendProps {
  categories: CategoryData[]
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const CategoryLegend = ({
  categories,
  selectedCurrency,
  exchangeRates,
}: CategoryLegendProps) => {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3">
      {categories.map((item) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 p-3 bg-zinc-800/40 rounded-xl border border-zinc-700/50 hover:bg-zinc-800/60 transition-all"
        >
          <div
            className="w-4 h-4 rounded-full shadow-lg shrink-0"
            style={{ backgroundColor: item.color }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-zinc-400 truncate mb-1">{item.name}</p>
            <p className="text-sm font-semibold text-white">
              {formatCurrency(item.value, selectedCurrency, exchangeRates)}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default CategoryLegend

