import type { ITransaction } from '../components/transaction/TransactionList'
import type { IBudgetLimit } from '../store/budgetLimitStore'

export interface BudgetStatus {
  budget: IBudgetLimit
  spent: number
  remaining: number
  percentage: number
  isExceeded: boolean
}

export const calculateBudgetStatus = (
  expenses: ITransaction[],
  budgets: IBudgetLimit[],
  accountId: string
): BudgetStatus[] => {
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1

  const lastDayOfMonth = new Date(currentYear, currentMonth, 0)

  const monthlyStart = `${currentYear}-${String(currentMonth).padStart(
    2,
    '0'
  )}-01`
  const monthlyEnd = `${currentYear}-${String(currentMonth).padStart(
    2,
    '0'
  )}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`

  const yearlyStart = `${currentYear}-01-01`
  const yearlyEnd = `${currentYear}-12-31`

  return budgets
    .filter((budget) => budget.accountId === accountId)
    .map((budget) => {
      const periodStart =
        budget.period === 'monthly' ? monthlyStart : yearlyStart
      const periodEnd = budget.period === 'monthly' ? monthlyEnd : yearlyEnd

      const categoryExpenses = expenses.filter(
        (expense) =>
          expense.category === budget.category &&
          expense.accountId === accountId &&
          expense.date >= periodStart &&
          expense.date <= periodEnd
      )

      const spent = categoryExpenses.reduce((sum, item) => sum + item.amount, 0)
      const remaining = budget.limit - spent
      const percentage = (spent / budget.limit) * 100
      const isExceeded = spent > budget.limit

      return {
        budget,
        spent,
        remaining,
        percentage,
        isExceeded,
      }
    })
}
