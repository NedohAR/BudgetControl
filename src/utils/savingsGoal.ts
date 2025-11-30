import { type ISavingsGoal } from '../store/savingsGoalStore'

export const getSavingsGoalProgress = (goal: ISavingsGoal): number => {
  return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)
}

export const getProgressColor = (progress: number): string => {
  if (progress >= 100) return 'bg-green-500'
  if (progress >= 75) return 'bg-blue-500'
  if (progress >= 50) return 'bg-yellow-500'
  return 'bg-red-500'
}
