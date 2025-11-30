import { type ITransaction } from '../components/transaction/TransactionList'
import { type IAccount } from '../store/accountStore'

export const calculateBalance = (
  revenue: ITransaction[],
  expenses: ITransaction[],
  account: IAccount | null,
  selectedAccountId: string | null
) => {
  const filteredRevenue = selectedAccountId
    ? revenue.filter((item) => item.accountId === selectedAccountId)
    : revenue
  const filteredExpense = selectedAccountId
    ? expenses.filter((item) => item.accountId === selectedAccountId)
    : expenses

  const totalRevenue = filteredRevenue.reduce(
    (sum, item) => sum + item.amount,
    0
  )
  const totalExpense = filteredExpense.reduce(
    (sum, item) => sum + item.amount,
    0
  )
  const initialBalance = account?.initialBalance || 0
  const balance = initialBalance + totalRevenue - totalExpense

  return { totalRevenue, totalExpense, balance }
}
