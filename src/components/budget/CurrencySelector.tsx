import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { CURRENCIES } from '../../constants/currencies'
import {
  useSelectedCurrency,
  useSetCurrency,
  useUpdateExchangeRates,
  useCurrencyLoading,
} from '../../store/currencyStore'

const CurrencySelector = () => {
  const selectedCurrency = useSelectedCurrency()
  const setCurrency = useSetCurrency()
  const updateExchangeRates = useUpdateExchangeRates()
  const isLoading = useCurrencyLoading()

  useEffect(() => {
    updateExchangeRates()
  }, [selectedCurrency, updateExchangeRates])

  const handleCurrencyChange = (currency: string) => {
    setCurrency(currency)
  }

  return (
    <div className="flex items-center gap-3">
      <select
        value={selectedCurrency}
        onChange={(e) => handleCurrencyChange(e.target.value)}
        disabled={isLoading}
        className="px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition text-sm disabled:opacity-50"
      >
        {CURRENCIES.map((currency) => (
          <option
            key={currency.code}
            value={currency.code}
            className="bg-zinc-800"
          >
            {currency.code}
          </option>
        ))}
      </select>
      {isLoading && (
        <motion.div
          className="w-4 h-4 border-2 border-zinc-400 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </div>
  )
}

export default CurrencySelector
