import { motion, AnimatePresence } from 'framer-motion'
import {
  CATEGORY_LIST,
  REVENUE_CATEGORY_LIST,
} from '../../constants/categories'
import { useAccounts } from '../../store/accountStore'
import DatePicker from '../ui/DatePicker'

export interface FilterState {
  searchQuery: string
  dateFrom: string
  dateTo: string
  amountMin: string
  amountMax: string
  category: string
  accountId: string
}

interface TransactionFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  showFilters: boolean
  onToggleFilters: () => void
}

const TransactionFilters = ({
  filters,
  onFiltersChange,
  showFilters,
  onToggleFilters,
}: TransactionFiltersProps) => {
  const accounts = useAccounts()
  const hasActiveFilters =
    filters.searchQuery ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.amountMin ||
    filters.amountMax ||
    filters.category ||
    filters.accountId

  const clearFilters = () => {
    onFiltersChange({
      searchQuery: '',
      dateFrom: '',
      dateTo: '',
      amountMin: '',
      amountMax: '',
      category: '',
      accountId: '',
    })
  }

  const allCategories = [
    ...new Set([...CATEGORY_LIST, ...REVENUE_CATEGORY_LIST]),
  ]

  const updateFilter = (key: keyof FilterState, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-zinc-300">
          Transaction History
        </h3>
        <motion.button
          onClick={onToggleFilters}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-zinc-400 hover:text-zinc-300 transition px-3 py-1.5 rounded-lg hover:bg-zinc-800/50"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </motion.button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-zinc-800 overflow-hidden"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-zinc-300">
                  Filters and Search
                </h4>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-zinc-500 hover:text-zinc-300 transition"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Search by Name
                </label>
                <input
                  type="text"
                  placeholder="Enter transaction name..."
                  value={filters.searchQuery}
                  onChange={(e) => updateFilter('searchQuery', e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                />
              </div>

              {accounts.length > 1 && (
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Account
                  </label>
                  <select
                    value={filters.accountId}
                    onChange={(e) => updateFilter('accountId', e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  >
                    <option value="" className="bg-zinc-800">
                      All Accounts
                    </option>
                    {accounts.map((account) => (
                      <option
                        key={account.id}
                        value={account.id}
                        className="bg-zinc-800"
                      >
                        {account.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm text-zinc-400 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                >
                  <option value="" className="bg-zinc-800">
                    All Categories
                  </option>
                  {allCategories.map((category) => (
                    <option
                      key={category}
                      value={category}
                      className="bg-zinc-800"
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DatePicker
                  label="Date From"
                  value={filters.dateFrom}
                  onChange={(date) => updateFilter('dateFrom', date)}
                  placeholder="Select start date"
                />
                <DatePicker
                  label="Date To"
                  value={filters.dateTo}
                  onChange={(date) => updateFilter('dateTo', date)}
                  placeholder="Select end date"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Amount From
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={filters.amountMin}
                    onChange={(e) => updateFilter('amountMin', e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Amount To
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={filters.amountMax}
                    onChange={(e) => updateFilter('amountMax', e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default TransactionFilters
