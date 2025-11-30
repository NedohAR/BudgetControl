import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  useExpenses,
  useRemoveExpenses,
  useRemoveRevenue,
  useRevenue,
} from '../../store/budgetStore'
import type { ITransaction } from './TransactionList'
import { useSelectedAccountId } from '../../store/accountStore'
import TransactionFilters, { type FilterState } from './TransactionFilters'
import TransactionSection from './TransactionSection'
import { filterTransactions } from '../../utils/filterTransactions'

interface TransactionHistoryProps {
  onEditTransaction?: (transaction: ITransaction) => void
}

const TransactionHistory = ({
  onEditTransaction,
}: TransactionHistoryProps = {}) => {
  const revenue = useRevenue()
  const expense = useExpenses()
  const removeRevenue = useRemoveRevenue()
  const removeExpenses = useRemoveExpenses()
  const selectedAccountId = useSelectedAccountId()

  const handleEditRevenue = (transaction: ITransaction) => {
    if (onEditTransaction) {
      onEditTransaction(transaction)
    }
  }

  const handleEditExpense = (transaction: ITransaction) => {
    if (onEditTransaction) {
      onEditTransaction(transaction)
    }
  }

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    dateFrom: '',
    dateTo: '',
    amountMin: '',
    amountMax: '',
    category: '',
    accountId: '',
  })
  const [showFilters, setShowFilters] = useState(false)

  const effectiveFilters = useMemo(() => {
    if (filters.accountId) {
      return filters
    }
    return { ...filters, accountId: selectedAccountId || '' }
  }, [filters, selectedAccountId])

  const filteredRevenue = useMemo(
    () => filterTransactions(revenue, effectiveFilters),
    [revenue, effectiveFilters]
  )

  const filteredExpenses = useMemo(
    () => filterTransactions(expense, effectiveFilters),
    [expense, effectiveFilters]
  )

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      <TransactionFilters
        filters={filters}
        onFiltersChange={setFilters}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
      />

      <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-zinc-800 overflow-hidden">
        <TransactionSection
          title="Revenue"
          transactions={filteredRevenue}
          allTransactions={revenue}
          onRemove={removeRevenue}
          onEdit={onEditTransaction ? handleEditRevenue : undefined}
          amountPrefix="+"
        />
        <TransactionSection
          title="Expenses"
          transactions={filteredExpenses}
          allTransactions={expense}
          onRemove={removeExpenses}
          onEdit={onEditTransaction ? handleEditExpense : undefined}
          amountPrefix="-"
          isLast
        />
      </div>
    </motion.div>
  )
}

export default TransactionHistory
