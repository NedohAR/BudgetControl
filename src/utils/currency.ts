import { CURRENCIES } from '../constants/currencies'
import type { ExchangeRates } from '../services/exchangeRateApi'

export const getCurrencySymbol = (currencyCode: string): string => {
  const currency = CURRENCIES.find((c) => c.code === currencyCode)
  return currency?.symbol || currencyCode
}

export const formatCurrency = (
  amount: number,
  currencyCode: string,
  exchangeRates: ExchangeRates,
  baseCurrency: string = 'UAH'
): string => {
  const symbol = getCurrencySymbol(currencyCode)

  if (
    !exchangeRates ||
    Object.keys(exchangeRates).length === 0 ||
    currencyCode === baseCurrency
  ) {
    return `${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ${symbol}`
  }

  const rate = exchangeRates[currencyCode]
  if (!rate || rate === 0) {
    return `${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ${symbol}`
  }


  const convertedAmount = amount * rate

  const formatted = convertedAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return `${formatted} ${symbol}`
}

export const convertAmount = (
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  exchangeRates: ExchangeRates,
  baseCurrency: string = 'UAH'
): number => {
  if (fromCurrency === toCurrency) return amount

  if (fromCurrency === baseCurrency) {
    const rate = exchangeRates[toCurrency] || 1
    return amount * rate
  }


  if (toCurrency === baseCurrency) {
    const rate = exchangeRates[fromCurrency] || 1
    return amount / rate
  }

  const fromRate = exchangeRates[fromCurrency] || 1
  const toRate = exchangeRates[toCurrency] || 1
  const amountInBase = amount / fromRate
  return amountInBase * toRate
}
