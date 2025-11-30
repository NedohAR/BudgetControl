import { create } from 'zustand'
import type { StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_CURRENCY } from '../constants/currencies'
import {
  fetchExchangeRates,
  type ExchangeRates,
} from '../services/exchangeRateApi'

export interface ICurrencyStore {
  selectedCurrency: string
  exchangeRates: ExchangeRates
  lastUpdated: string | null
  isLoading: boolean
  setCurrency: (currency: string) => void
  updateExchangeRates: () => Promise<void>
}

const currencyStore: StateCreator<ICurrencyStore> = (set) => ({
  selectedCurrency: DEFAULT_CURRENCY,
  exchangeRates: {},
  lastUpdated: null,
  isLoading: false,
  setCurrency: (currency) => set({ selectedCurrency: currency }),
  updateExchangeRates: async () => {
    set({ isLoading: true })
    try {

      const data = await fetchExchangeRates('UAH')
      set({
        exchangeRates: data.rates,
        lastUpdated: data.date,
        isLoading: false,
      })
    } catch (error) {
      console.error('Failed to update exchange rates:', error)
      set({ isLoading: false })
    }
  },
})

export const useCurrencyStore = create<ICurrencyStore>()(
  persist(currencyStore, { name: 'currency-storage' })
)

export const useSelectedCurrency = () =>
  useCurrencyStore((state) => state.selectedCurrency)
export const useExchangeRates = () =>
  useCurrencyStore((state) => state.exchangeRates)
export const useSetCurrency = () =>
  useCurrencyStore((state) => state.setCurrency)
export const useUpdateExchangeRates = () =>
  useCurrencyStore((state) => state.updateExchangeRates)
export const useCurrencyLoading = () =>
  useCurrencyStore((state) => state.isLoading)


