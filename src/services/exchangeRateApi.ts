const EXCHANGE_RATE_API = 'https://api.exchangerate-api.com/v4/latest'

export interface ExchangeRates {
  [currency: string]: number
}

export interface ExchangeRateResponse {
  base: string
  date: string
  rates: ExchangeRates
}

export const fetchExchangeRates = async (
  baseCurrency: string = 'UAH'
): Promise<ExchangeRateResponse> => {
  try {
    const response = await fetch(`${EXCHANGE_RATE_API}/${baseCurrency}`)
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates')
    }
    const data: ExchangeRateResponse = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching exchange rates:', error)
    const defaultRates: ExchangeRates = {}
    const currencies = ['USD', 'PLN', 'UAH', 'EUR', 'GBP', 'JPY', 'CNY', 'CAD', 'AUD']
    currencies.forEach((curr) => {
      defaultRates[curr] = curr === baseCurrency ? 1 : 1
    })
    return {
      base: baseCurrency,
      date: new Date().toISOString().split('T')[0],
      rates: defaultRates,
    }
  }
}

