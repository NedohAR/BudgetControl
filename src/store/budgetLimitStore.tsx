import { create } from 'zustand'
import type { StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'
import { useAuthStore } from './authStore'

export interface IBudgetLimit {
  id: string
  category: string
  limit: number
  period: 'monthly' | 'yearly'
  accountId: string
  createdAt: string
}

export interface IBudgetLimitStore {
  budgetLimits: IBudgetLimit[]
  addBudgetLimit: (
    category: string,
    limit: number,
    period: 'monthly' | 'yearly',
    accountId: string
  ) => void
  updateBudgetLimit: (
    id: string,
    limit: number,
    period: 'monthly' | 'yearly'
  ) => void
  deleteBudgetLimit: (id: string) => void
  getBudgetLimitsByAccount: (accountId: string) => IBudgetLimit[]
  deleteBudgetLimitsByAccount: (accountId: string) => void
}

const budgetLimitStore: StateCreator<IBudgetLimitStore> = (set, get) => ({
  budgetLimits: [],
  addBudgetLimit: (category, limit, period, accountId) =>
    set((state) => ({
      budgetLimits: [
        ...state.budgetLimits,
        {
          id: crypto.randomUUID(),
          category,
          limit,
          period,
          accountId,
          createdAt: new Date().toISOString(),
        },
      ],
    })),
  updateBudgetLimit: (id, limit, period) =>
    set((state) => ({
      budgetLimits: state.budgetLimits.map((budget) =>
        budget.id === id ? { ...budget, limit, period } : budget
      ),
    })),
  deleteBudgetLimit: (id) =>
    set((state) => ({
      budgetLimits: state.budgetLimits.filter((budget) => budget.id !== id),
    })),
  getBudgetLimitsByAccount: (accountId) => {
    return get().budgetLimits.filter((budget) => budget.accountId === accountId)
  },
  deleteBudgetLimitsByAccount: (accountId) =>
    set((state) => ({
      budgetLimits: state.budgetLimits.filter(
        (budget) => budget.accountId !== accountId
      ),
    })),
})

const getBudgetLimitStorageName = () => {
  const user = useAuthStore.getState().user
  return `budget-limit-storage-${user?.uid || 'guest'}`
}

export const useBudgetLimitStore = create<IBudgetLimitStore>()(
  persist(budgetLimitStore, { name: getBudgetLimitStorageName() })
)

let previousUserId: string | undefined = undefined
useAuthStore.subscribe((state) => {
  const currentUserId = state.user?.uid
  if (previousUserId !== currentUserId) {
    previousUserId = currentUserId
    const newName = getBudgetLimitStorageName()

    try {
      const storedData = localStorage.getItem(newName)
      const newState = storedData
        ? JSON.parse(storedData).state
        : { budgetLimits: [] }

      useBudgetLimitStore.persist.setOptions({ name: newName })

      useBudgetLimitStore.setState(newState)
    } catch (error) {
      console.error('Error loading budget limit data:', error)
      useBudgetLimitStore.persist.setOptions({ name: newName })
      useBudgetLimitStore.setState({ budgetLimits: [] })
    }
  }
})

export const useBudgetLimits = () =>
  useBudgetLimitStore((state) => state.budgetLimits)
export const useAddBudgetLimit = () =>
  useBudgetLimitStore((state) => state.addBudgetLimit)
export const useUpdateBudgetLimit = () =>
  useBudgetLimitStore((state) => state.updateBudgetLimit)
export const useDeleteBudgetLimit = () =>
  useBudgetLimitStore((state) => state.deleteBudgetLimit)
export const useGetBudgetLimitsByAccount = () =>
  useBudgetLimitStore((state) => state.getBudgetLimitsByAccount)
export const useDeleteBudgetLimitsByAccount = () =>
  useBudgetLimitStore((state) => state.deleteBudgetLimitsByAccount)
