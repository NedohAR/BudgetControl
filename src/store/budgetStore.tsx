import { create } from 'zustand'
import type { StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'
import { useAuthStore } from './authStore'

interface ITransaction {
  id: string
  title: string
  amount: number
  date: string
  category: string
  accountId: string
}

export interface IBudgetStore {
  revenue: ITransaction[]
  expenses: ITransaction[]
  addRevenue: (
    title: string,
    amount: number,
    category: string,
    accountId: string,
    date?: string
  ) => void
  addExpenses: (
    title: string,
    amount: number,
    category: string,
    accountId: string,
    date?: string
  ) => void
  updateRevenue: (
    id: string,
    title: string,
    amount: number,
    category: string,
    accountId: string,
    date?: string
  ) => void
  updateExpenses: (
    id: string,
    title: string,
    amount: number,
    category: string,
    accountId: string,
    date?: string
  ) => void
  removeRevenue: (id: string) => void
  removeExpenses: (id: string) => void
  removeTransactionsByAccount: (accountId: string) => void
}

const budgetStore: StateCreator<IBudgetStore> = (set) => ({
  revenue: [],
  expenses: [],
  addRevenue: (title, amount, category, accountId, date) =>
    set((state) => ({
      revenue: [
        ...state.revenue,
        {
          id: crypto.randomUUID(),
          title,
          amount,
          date: date || new Date().toISOString().split('T')[0],
          category,
          accountId,
        },
      ],
    })),
  addExpenses: (title, amount, category, accountId, date) =>
    set((state) => ({
      expenses: [
        ...state.expenses,
        {
          id: crypto.randomUUID(),
          title,
          amount,
          date: date || new Date().toISOString().split('T')[0],
          category,
          accountId,
        },
      ],
    })),
  removeRevenue: (id) =>
    set((state) => ({
      revenue: state.revenue.filter((rev) => rev.id !== id),
    })),
  updateRevenue: (id, title, amount, category, accountId, date) =>
    set((state) => ({
      revenue: state.revenue.map((rev) =>
        rev.id === id
          ? {
              ...rev,
              title,
              amount,
              category,
              accountId,
              date: date || rev.date,
            }
          : rev
      ),
    })),
  updateExpenses: (id, title, amount, category, accountId, date) =>
    set((state) => ({
      expenses: state.expenses.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              title,
              amount,
              category,
              accountId,
              date: date || exp.date,
            }
          : exp
      ),
    })),
  removeExpenses: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((exp) => exp.id !== id),
    })),
  removeTransactionsByAccount: (accountId) =>
    set((state) => ({
      revenue: state.revenue.filter((rev) => rev.accountId !== accountId),
      expenses: state.expenses.filter((exp) => exp.accountId !== accountId),
    })),
})

const getBudgetStorageName = () => {
  const user = useAuthStore.getState().user
  return `budget-storage-${user?.uid || 'guest'}`
}

export const useBudgetStore = create<IBudgetStore>()(
  persist(budgetStore, { name: getBudgetStorageName() })
)

let previousUserId: string | undefined = undefined
useAuthStore.subscribe((state) => {
  const currentUserId = state.user?.uid
  if (previousUserId !== currentUserId) {
    previousUserId = currentUserId
    const newName = getBudgetStorageName()

    try {
      const storedData = localStorage.getItem(newName)
      const newState = storedData
        ? JSON.parse(storedData).state
        : { revenue: [], expenses: [] }

      useBudgetStore.persist.setOptions({ name: newName })

      useBudgetStore.setState(newState)
    } catch (error) {
      console.error('Error loading budget data:', error)
      useBudgetStore.persist.setOptions({ name: newName })
      useBudgetStore.setState({ revenue: [], expenses: [] })
    }
  }
})

export const useRevenue = () => useBudgetStore((state) => state.revenue)
export const useExpenses = () => useBudgetStore((state) => state.expenses)
export const useAddRevenue = () => useBudgetStore((state) => state.addRevenue)
export const useAddExpenses = () => useBudgetStore((state) => state.addExpenses)
export const useUpdateRevenue = () =>
  useBudgetStore((state) => state.updateRevenue)
export const useUpdateExpenses = () =>
  useBudgetStore((state) => state.updateExpenses)
export const useRemoveRevenue = () =>
  useBudgetStore((state) => state.removeRevenue)
export const useRemoveExpenses = () =>
  useBudgetStore((state) => state.removeExpenses)
export const useRemoveTransactionsByAccount = () =>
  useBudgetStore((state) => state.removeTransactionsByAccount)
