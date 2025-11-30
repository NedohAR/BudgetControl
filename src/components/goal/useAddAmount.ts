import { useSelectedAccountId, useGetAccount } from '../../store/accountStore'
import { useRevenue, useExpenses } from '../../store/budgetStore'
import { type ISavingsGoal } from '../../store/savingsGoalStore'
import { useAdjustAccountBalance } from '../../store/accountStore'
import { useAddToSavingsGoal } from '../../store/savingsGoalStore'

interface UseAddAmountProps {
  goals: ISavingsGoal[]
  onInsufficientBalance: () => void
}

export const useAddAmount = ({
  goals,
  onInsufficientBalance,
}: UseAddAmountProps) => {
  const selectedAccountId = useSelectedAccountId()
  const getAccount = useGetAccount()
  const revenue = useRevenue()
  const expenses = useExpenses()
  const adjustAccountBalance = useAdjustAccountBalance()
  const addToSavingsGoal = useAddToSavingsGoal()

  const validateAndAddAmount = (
    goalId: string,
    amount: number
  ): { success: boolean; message?: string } => {
    if (!selectedAccountId) {
      return { success: false, message: 'No account selected' }
    }

    const account = getAccount(selectedAccountId)
    if (!account) {
      return { success: false, message: 'Account not found' }
    }

    const filteredRevenue = revenue.filter(
      (item) => item.accountId === selectedAccountId
    )
    const filteredExpenses = expenses.filter(
      (item) => item.accountId === selectedAccountId
    )

    const currentBalance =
      account.initialBalance +
      filteredRevenue.reduce((sum, item) => sum + item.amount, 0) -
      filteredExpenses.reduce((sum, item) => sum + item.amount, 0)

    const totalInGoals = goals.reduce(
      (sum, goal) => sum + goal.currentAmount,
      0
    )
    const availableBalance = currentBalance - totalInGoals

    if (amount > availableBalance) {
      onInsufficientBalance()
      return { success: false, message: 'Insufficient balance' }
    }

    addToSavingsGoal(goalId, amount)
    adjustAccountBalance(selectedAccountId, -amount)
    return { success: true }
  }

  return { validateAndAddAmount }
}
