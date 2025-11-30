import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useRevenue, useExpenses } from '../../store/budgetStore'
import {
  useSelectedCurrency,
  useExchangeRates,
} from '../../store/currencyStore'
import { useSelectedAccountId } from '../../store/accountStore'
import {
  getExpensesByCategory,
  getRevenueByCategory,
  getMonthlyTrends,
} from '../../utils/statistics'
import StatisticsHeader from './StatisticsHeader'
import StatisticsEmptyState from './StatisticsEmptyState'
import CategoryDistribution from './CategoryDistribution'
import MonthlyTrendsChart from './MonthlyTrendsChart'
import RevenueExpensesChart from './RevenueExpensesChart'

interface StatisticsProps {
  onClose?: () => void
}

const Statistics = ({ onClose }: StatisticsProps) => {
  const revenue = useRevenue()
  const expenses = useExpenses()
  const selectedCurrency = useSelectedCurrency()
  const exchangeRates = useExchangeRates()
  const selectedAccountId = useSelectedAccountId()

  const filteredRevenue = useMemo(
    () =>
      selectedAccountId
        ? revenue.filter((item) => item.accountId === selectedAccountId)
        : revenue,
    [revenue, selectedAccountId]
  )

  const filteredExpenses = useMemo(
    () =>
      selectedAccountId
        ? expenses.filter((item) => item.accountId === selectedAccountId)
        : expenses,
    [expenses, selectedAccountId]
  )

  const expensesByCategory = useMemo(
    () => getExpensesByCategory(filteredExpenses),
    [filteredExpenses]
  )

  const revenueByCategory = useMemo(
    () => getRevenueByCategory(filteredRevenue),
    [filteredRevenue]
  )

  const monthlyTrends = useMemo(
    () => getMonthlyTrends(filteredRevenue, filteredExpenses),
    [filteredRevenue, filteredExpenses]
  )

  const hasData = filteredExpenses.length > 0 || filteredRevenue.length > 0

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <StatisticsHeader onClose={onClose} />

      {!hasData ? (
        <StatisticsEmptyState />
      ) : (
        <div className="space-y-6">
          {(filteredRevenue.length > 0 || filteredExpenses.length > 0) && (
            <CategoryDistribution
              revenueData={revenueByCategory}
              expensesData={expensesByCategory}
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
              hasRevenue={filteredRevenue.length > 0}
              hasExpenses={filteredExpenses.length > 0}
            />
          )}

          {monthlyTrends.length > 0 && (
            <>
              <MonthlyTrendsChart
                data={monthlyTrends}
                selectedCurrency={selectedCurrency}
                exchangeRates={exchangeRates}
              />
              <RevenueExpensesChart
                data={monthlyTrends}
                selectedCurrency={selectedCurrency}
                exchangeRates={exchangeRates}
              />
            </>
          )}
        </div>
      )}
    </motion.div>
  )
}

export default Statistics
