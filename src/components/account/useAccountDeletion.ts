import { type IAccount } from '../../store/accountStore'
import { useRemoveTransactionsByAccount } from '../../store/budgetStore'
import { useDeleteBudgetLimitsByAccount } from '../../store/budgetLimitStore'
import {
  useDeleteSavingsGoalsByAccount,
  useGetSavingsGoalsByAccount,
} from '../../store/savingsGoalStore'
import {
  useDeleteAccount,
  useAdjustAccountBalance,
} from '../../store/accountStore'

interface UseAccountDeletionProps {
  onTransferNeeded: (options: {
    totalInGoals: number
    otherAccounts: IAccount[]
    onConfirm: (accountId: string) => void
  }) => void
  onDeleteComplete: () => void
}

export const useAccountDeletion = () => {
  const deleteAccount = useDeleteAccount()
  const adjustAccountBalance = useAdjustAccountBalance()
  const removeTransactionsByAccount = useRemoveTransactionsByAccount()
  const deleteBudgetLimitsByAccount = useDeleteBudgetLimitsByAccount()
  const deleteSavingsGoalsByAccount = useDeleteSavingsGoalsByAccount()
  const getSavingsGoalsByAccount = useGetSavingsGoalsByAccount()

  const deleteAccountWithCleanup = (
    id: string,
    accounts: IAccount[],
    { onTransferNeeded, onDeleteComplete }: UseAccountDeletionProps
  ) => {
    const goals = getSavingsGoalsByAccount(id)
    const totalInGoals = goals.reduce(
      (sum, goal) => sum + goal.currentAmount,
      0
    )

    if (totalInGoals > 0) {
      const otherAccounts = accounts.filter((acc) => acc.id !== id)
      if (otherAccounts.length > 0) {
        onTransferNeeded({
          totalInGoals,
          otherAccounts,
          onConfirm: (targetAccountId: string) => {
            adjustAccountBalance(targetAccountId, totalInGoals)
            performDeletion(id)
            onDeleteComplete()
          },
        })
        return
      }
    }

    performDeletion(id)
    onDeleteComplete()
  }

  const performDeletion = (id: string) => {
    removeTransactionsByAccount(id)
    deleteBudgetLimitsByAccount(id)
    deleteSavingsGoalsByAccount(id)
    deleteAccount(id)
  }

  return { deleteAccountWithCleanup }
}
