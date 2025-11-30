import { create } from 'zustand'
import type { StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'
import { useAuthStore } from './authStore'

export interface ISavingsGoal {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  accountId: string
  createdAt: string
  targetDate?: string
}

export interface ISavingsGoalStore {
  savingsGoals: ISavingsGoal[]
  addSavingsGoal: (
    title: string,
    targetAmount: number,
    accountId: string,
    targetDate?: string
  ) => void
  updateSavingsGoal: (
    id: string,
    title: string,
    targetAmount: number,
    targetDate?: string
  ) => void
  addToSavingsGoal: (id: string, amount: number) => void
  deleteSavingsGoal: (id: string) => void
  getSavingsGoalsByAccount: (accountId: string) => ISavingsGoal[]
  deleteSavingsGoalsByAccount: (accountId: string) => void
}

const savingsGoalStore: StateCreator<ISavingsGoalStore> = (set, get) => ({
  savingsGoals: [],
  addSavingsGoal: (title, targetAmount, accountId, targetDate) =>
    set((state) => ({
      savingsGoals: [
        ...state.savingsGoals,
        {
          id: crypto.randomUUID(),
          title,
          targetAmount,
          currentAmount: 0,
          accountId,
          targetDate,
          createdAt: new Date().toISOString(),
        },
      ],
    })),
  updateSavingsGoal: (id, title, targetAmount, targetDate) =>
    set((state) => ({
      savingsGoals: state.savingsGoals.map((goal) =>
        goal.id === id ? { ...goal, title, targetAmount, targetDate } : goal
      ),
    })),
  addToSavingsGoal: (id, amount) =>
    set((state) => ({
      savingsGoals: state.savingsGoals.map((goal) =>
        goal.id === id
          ? { ...goal, currentAmount: Math.max(0, goal.currentAmount + amount) }
          : goal
      ),
    })),
  deleteSavingsGoal: (id) =>
    set((state) => ({
      savingsGoals: state.savingsGoals.filter((goal) => goal.id !== id),
    })),
  getSavingsGoalsByAccount: (accountId) => {
    return get().savingsGoals.filter((goal) => goal.accountId === accountId)
  },
  deleteSavingsGoalsByAccount: (accountId) =>
    set((state) => ({
      savingsGoals: state.savingsGoals.filter(
        (goal) => goal.accountId !== accountId
      ),
    })),
})

const getSavingsGoalStorageName = () => {
  const user = useAuthStore.getState().user
  return `savings-goal-storage-${user?.uid || 'guest'}`
}

export const useSavingsGoalStore = create<ISavingsGoalStore>()(
  persist(savingsGoalStore, { name: getSavingsGoalStorageName() })
)

let previousUserId: string | undefined = undefined
useAuthStore.subscribe((state) => {
  const currentUserId = state.user?.uid
  if (previousUserId !== currentUserId) {
    previousUserId = currentUserId
    const newName = getSavingsGoalStorageName()

    try {
      const storedData = localStorage.getItem(newName)
      const newState = storedData
        ? JSON.parse(storedData).state
        : { savingsGoals: [] }

      useSavingsGoalStore.persist.setOptions({ name: newName })

      useSavingsGoalStore.setState(newState)
    } catch (error) {
      console.error('Error loading savings goal data:', error)
      useSavingsGoalStore.persist.setOptions({ name: newName })
      useSavingsGoalStore.setState({ savingsGoals: [] })
    }
  }
})

export const useSavingsGoals = () =>
  useSavingsGoalStore((state) => state.savingsGoals)
export const useAddSavingsGoal = () =>
  useSavingsGoalStore((state) => state.addSavingsGoal)
export const useUpdateSavingsGoal = () =>
  useSavingsGoalStore((state) => state.updateSavingsGoal)
export const useAddToSavingsGoal = () =>
  useSavingsGoalStore((state) => state.addToSavingsGoal)
export const useDeleteSavingsGoal = () =>
  useSavingsGoalStore((state) => state.deleteSavingsGoal)
export const useGetSavingsGoalsByAccount = () =>
  useSavingsGoalStore((state) => state.getSavingsGoalsByAccount)
export const useDeleteSavingsGoalsByAccount = () =>
  useSavingsGoalStore((state) => state.deleteSavingsGoalsByAccount)
