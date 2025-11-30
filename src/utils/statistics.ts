import type { ITransaction } from '../components/transaction/TransactionList'

export interface CategoryData {
  name: string
  value: number
  color: string
}

export interface MonthlyData {
  month: string
  revenue: number
  expenses: number
  balance: number
}

const COLORS = [
  '#3b82f6', // blue-500
  '#ef4444', // red-500
  '#22c55e', // green-500
  '#f59e0b', // amber-500
  '#8b5cf6', // violet-500
  '#ec4899', // pink-500
  '#06b6d4', // cyan-500
  '#f97316', // orange-500
  '#84cc16', // lime-500
  '#6366f1', // indigo-500
]

export const getExpensesByCategory = (
  expenses: ITransaction[]
): CategoryData[] => {
  const categoryMap = new Map<string, number>()

  expenses.forEach((expense) => {
    const current = categoryMap.get(expense.category) || 0
    categoryMap.set(expense.category, current + expense.amount)
  })

  return Array.from(categoryMap.entries())
    .map(([name, value], index) => ({
      name,
      value,
      color: COLORS[index % COLORS.length],
    }))
    .sort((a, b) => b.value - a.value)
}

export const getRevenueByCategory = (
  revenue: ITransaction[]
): CategoryData[] => {
  const categoryMap = new Map<string, number>()

  revenue.forEach((item) => {
    const current = categoryMap.get(item.category) || 0
    categoryMap.set(item.category, current + item.amount)
  })

  return Array.from(categoryMap.entries())
    .map(([name, value], index) => ({
      name,
      value,
      color: COLORS[index % COLORS.length],
    }))
    .sort((a, b) => b.value - a.value)
}

export const getMonthlyTrends = (
  revenue: ITransaction[],
  expenses: ITransaction[]
): MonthlyData[] => {
  const monthlyMap = new Map<string, { revenue: number; expenses: number }>()

  const processTransactions = (
    transactions: ITransaction[],
    type: 'revenue' | 'expenses'
  ) => {
    transactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`

      const current = monthlyMap.get(monthKey) || {
        revenue: 0,
        expenses: 0,
      }

      if (type === 'revenue') {
        current.revenue += transaction.amount
      } else {
        current.expenses += transaction.amount
      }

      monthlyMap.set(monthKey, current)
    })
  }

  processTransactions(revenue, 'revenue')
  processTransactions(expenses, 'expenses')

  return Array.from(monthlyMap.entries())
    .map(([key, data]) => {
      const date = new Date(key + '-01')
      const monthName = date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
      return {
        month: monthName,
        monthKey: key,
        revenue: data.revenue,
        expenses: data.expenses,
        balance: data.revenue - data.expenses,
      }
    })
    .sort((a, b) => {
      return a.monthKey.localeCompare(b.monthKey)
    })
    .map(({ monthKey: _monthKey, ...rest }) => rest)
}
