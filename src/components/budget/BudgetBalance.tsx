import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExpenses, useRevenue } from '../../store/budgetStore'
import {
  useSelectedCurrency,
  useExchangeRates,
} from '../../store/currencyStore'
import { useSelectedAccountId, useGetAccount } from '../../store/accountStore'
import { useBudgetLimits } from '../../store/budgetLimitStore'
import { useSavingsGoals } from '../../store/savingsGoalStore'
import { formatCurrency } from '../../utils/currency'
import { calculateBudgetStatus } from '../../utils/budgetCalculations'
import { calculateBalance } from '../../utils/budgetBalance'
import CurrencySelector from './CurrencySelector'
import BudgetManager from './BudgetManager'
import SavingsGoalManager from '../goal/SavingsGoalManager'
import BalanceCard from './BalanceCard'
import BudgetWarning from './BudgetWarning'
import SavingsGoalPreview from '../goal/SavingsGoalPreview'

interface BudgetBalanceProps {
  onShowStatistics?: () => void
  openPopup?: 'accounts' | 'budgets' | 'goals' | null
  onOpenPopupChange?: (popup: 'accounts' | 'budgets' | 'goals' | null) => void
}

const BudgetBalance = ({
  onShowStatistics,
  openPopup,
  onOpenPopupChange,
}: BudgetBalanceProps) => {
  const revenue = useRevenue()
  const expense = useExpenses()
  const selectedCurrency = useSelectedCurrency()
  const exchangeRates = useExchangeRates()
  const selectedAccountId = useSelectedAccountId()
  const getAccount = useGetAccount()
  const budgetLimits = useBudgetLimits()
  const allSavingsGoals = useSavingsGoals()

  const account = selectedAccountId ? getAccount(selectedAccountId) : null

  const { totalRevenue, totalExpense, balance } = useMemo(
    () =>
      calculateBalance(
        revenue,
        expense,
        account || null,
        selectedAccountId || null
      ),
    [revenue, expense, selectedAccountId, account]
  )

  const budgetStatuses = useMemo(() => {
    if (!selectedAccountId) return []
    return calculateBudgetStatus(expense, budgetLimits, selectedAccountId)
  }, [expense, budgetLimits, selectedAccountId])

  const exceededBudgets = budgetStatuses.filter((status) => status.isExceeded)
  const nearLimitBudgets = budgetStatuses.filter(
    (status) => !status.isExceeded && status.percentage >= 80
  )

  const savingsGoals = useMemo(() => {
    if (!selectedAccountId) return []
    return allSavingsGoals.filter(
      (goal) => goal.accountId === selectedAccountId
    )
  }, [selectedAccountId, allSavingsGoals])

  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
    >
      <div className="bg-linear-to-br from-zinc-800/80 to-zinc-900/80 backdrop-blur-2xl rounded-3xl p-8 border border-zinc-700/50 shadow-2xl relative">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <BudgetManager
            isOpen={openPopup === 'budgets'}
            onOpenChange={(isOpen) =>
              onOpenPopupChange?.(isOpen ? 'budgets' : null)
            }
            onOpen={() => onOpenPopupChange?.('budgets')}
          />
          <SavingsGoalManager
            isOpen={openPopup === 'goals'}
            onOpenChange={(isOpen) =>
              onOpenPopupChange?.(isOpen ? 'goals' : null)
            }
            onOpen={() => onOpenPopupChange?.('goals')}
          />
          <CurrencySelector />
          {onShowStatistics && (
            <motion.button
              onClick={onShowStatistics}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-300 hover:text-white transition-all"
              title="Statistics and Analytics"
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
                  d="M3 13l4-4 4 4M3 17l4-4 4 4m5-9l4-4 4 4m-4 4l4 4 4-4M9 21h6"
                />
              </svg>
            </motion.button>
          )}
        </div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-zinc-400 text-sm">
            {account ? `${account.name} Balance` : 'Total Balance'}
          </p>
        </div>
        <h2 className="text-6xl font-bold mb-6">
          {formatCurrency(balance, selectedCurrency, exchangeRates)}
        </h2>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <BalanceCard
            label="Revenue"
            amount={totalRevenue}
            prefix="+"
            selectedCurrency={selectedCurrency}
            exchangeRates={exchangeRates}
            delay={0.2}
            xOffset={-20}
          />
          <BalanceCard
            label="Expenses"
            amount={totalExpense}
            prefix="-"
            selectedCurrency={selectedCurrency}
            exchangeRates={exchangeRates}
            delay={0.25}
            xOffset={20}
          />
        </div>

        <AnimatePresence>
          {exceededBudgets.length > 0 && (
            <BudgetWarning
              statuses={exceededBudgets}
              type="exceeded"
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
            />
          )}

          {nearLimitBudgets.length > 0 && exceededBudgets.length === 0 && (
            <BudgetWarning
              statuses={nearLimitBudgets}
              type="nearLimit"
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
            />
          )}
        </AnimatePresence>

        {savingsGoals.length > 0 && (
          <div className="space-y-2">
            <p className="text-zinc-400 text-xs font-semibold">Savings Goals</p>
            {savingsGoals.slice(0, 2).map((goal) => (
              <SavingsGoalPreview
                key={goal.id}
                goal={goal}
                selectedCurrency={selectedCurrency}
                exchangeRates={exchangeRates}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default BudgetBalance
