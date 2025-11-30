import { create } from 'zustand'
import type { StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'
import { useAuthStore } from './authStore'

export interface IAccount {
  id: string
  name: string
  color: string
  initialBalance: number
  createdAt: string
}

export interface IAccountStore {
  accounts: IAccount[]
  selectedAccountId: string | null
  addAccount: (name: string, color: string, initialBalance: number) => string
  updateAccount: (id: string, name: string, color: string) => void
  deleteAccount: (id: string) => void
  setSelectedAccount: (id: string | null) => void
  getAccount: (id: string) => IAccount | undefined
  adjustAccountBalance: (id: string, amount: number) => void
}


const accountStore: StateCreator<IAccountStore> = (set, get) => ({
  accounts: [],
  selectedAccountId: null,
  addAccount: (name, color, initialBalance) => {
    const newAccount: IAccount = {
      id: crypto.randomUUID(),
      name,
      color,
      initialBalance,
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      accounts: [...state.accounts, newAccount],
      selectedAccountId:
        state.selectedAccountId === null
          ? newAccount.id
          : state.selectedAccountId,
    }))
    return newAccount.id
  },
  updateAccount: (id, name, color) =>
    set((state) => ({
      accounts: state.accounts.map((acc) =>
        acc.id === id ? { ...acc, name, color } : acc
      ),
    })),
  deleteAccount: (id) =>
    set((state) => {
      const remainingAccounts = state.accounts.filter((acc) => acc.id !== id)
      return {
        accounts: remainingAccounts,
        selectedAccountId:
          state.selectedAccountId === id
            ? remainingAccounts.length > 0
              ? remainingAccounts[0].id
              : null
            : state.selectedAccountId,
      }
    }),
  setSelectedAccount: (id) => set({ selectedAccountId: id }),
  getAccount: (id) => get().accounts.find((acc) => acc.id === id),
  adjustAccountBalance: (id, amount) =>
    set((state) => ({
      accounts: state.accounts.map((acc) =>
        acc.id === id
          ? { ...acc, initialBalance: acc.initialBalance + amount }
          : acc
      ),
    })),
})

const getAccountStorageName = () => {
  const user = useAuthStore.getState().user
  return `account-storage-${user?.uid || 'guest'}`
}

export const useAccountStore = create<IAccountStore>()(
  persist(accountStore, { name: getAccountStorageName() })
)

let previousUserId: string | undefined = undefined
useAuthStore.subscribe((state) => {
  const currentUserId = state.user?.uid
  if (previousUserId !== currentUserId) {
    previousUserId = currentUserId
    const newName = getAccountStorageName()

    try {
      const storedData = localStorage.getItem(newName)
      const newState = storedData
        ? JSON.parse(storedData).state
        : { accounts: [], selectedAccountId: null }

      useAccountStore.persist.setOptions({ name: newName })

      useAccountStore.setState(newState)
    } catch (error) {
      console.error('Error loading account data:', error)
      useAccountStore.persist.setOptions({ name: newName })
      useAccountStore.setState({ accounts: [], selectedAccountId: null })
    }
  }
})

export const useAccounts = () => useAccountStore((state) => state.accounts)
export const useSelectedAccountId = () =>
  useAccountStore((state) => state.selectedAccountId)
export const useAddAccount = () => useAccountStore((state) => state.addAccount)
export const useUpdateAccount = () =>
  useAccountStore((state) => state.updateAccount)
export const useDeleteAccount = () =>
  useAccountStore((state) => state.deleteAccount)
export const useSetSelectedAccount = () =>
  useAccountStore((state) => state.setSelectedAccount)
export const useGetAccount = () => useAccountStore((state) => state.getAccount)
export const useAdjustAccountBalance = () =>
  useAccountStore((state) => state.adjustAccountBalance)
