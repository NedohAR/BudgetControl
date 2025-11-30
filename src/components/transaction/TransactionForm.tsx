import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAddExpenses, useAddRevenue } from '../../store/budgetStore'
import { useSelectedAccountId, useAccounts } from '../../store/accountStore'
import {
  CATEGORY_LIST,
  REVENUE_CATEGORY_LIST,
} from '../../constants/categories'
import DatePicker from '../ui/DatePicker'

const TransactionForm = () => {
  const addRevenue = useAddRevenue()
  const addExpense = useAddExpenses()
  const selectedAccountId = useSelectedAccountId()
  const accounts = useAccounts()

  const [isOpen, setIsOpen] = useState(false)
  const [type, setType] = useState<'revenue' | 'expense'>('revenue')
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    accountId: selectedAccountId || '',
    date: new Date().toISOString().split('T')[0],
  })

  useEffect(() => {
    if (selectedAccountId) {
      setForm((prev) => ({ ...prev, accountId: selectedAccountId }))
    }
  }, [selectedAccountId])

  const categories = type === 'revenue' ? REVENUE_CATEGORY_LIST : CATEGORY_LIST

  const handleAdd = () => {
    if (!form.title || !form.amount || !form.category || !form.accountId) return
    const amount = Number(form.amount)
    if (!amount || amount <= 0) return

    if (type === 'revenue') {
      addRevenue(form.title, amount, form.category, form.accountId, form.date)
    } else {
      addExpense(form.title, amount, form.category, form.accountId, form.date)
    }

    setForm((prev) => ({
      title: '',
      amount: '',
      category: '',
      accountId: prev.accountId,
      date: new Date().toISOString().split('T')[0],
    }))
    setIsOpen(false)
  }

  const handleTypeChange = (newType: 'revenue' | 'expense') => {
    setType(newType)
    setForm((prev) => ({ ...prev, category: '' }))
  }

  const handleCancel = () => {
    setIsOpen(false)
    setForm({
      title: '',
      amount: '',
      category: '',
      accountId: selectedAccountId || '',
      date: new Date().toISOString().split('T')[0],
    })
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
        className="w-full bg-gray-300 text-black font-semibold py-3.5 rounded-2xl hover:bg-zinc-200 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        Add Transaction
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-zinc-800 overflow-hidden"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-zinc-300">Add Transaction</h4>
                <button
                  onClick={handleCancel}
                  className="text-zinc-400 hover:text-white transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="bg-zinc-900/50 backdrop-blur-xl rounded-2xl p-1.5 border border-zinc-800 inline-flex">
                <button
                  onClick={() => handleTypeChange('revenue')}
                  className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                    type === 'revenue'
                      ? 'bg-zinc-800 text-white shadow-lg'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Revenue
                </button>
                <button
                  onClick={() => handleTypeChange('expense')}
                  className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
                    type === 'expense'
                      ? 'bg-zinc-800 text-white shadow-lg'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Expense
                </button>
              </div>

              <div className="space-y-4">
                {accounts.length > 1 && (
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">
                      Account
                    </label>
                    <select
                      value={form.accountId}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          accountId: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                    >
                      <option value="" className="bg-zinc-800">
                        Select account
                      </option>
                      {accounts.map((account) => (
                        <option
                          key={account.id}
                          value={account.id}
                          className="bg-zinc-800"
                        >
                          {account.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <DatePicker
                  label="Date"
                  value={form.date}
                  onChange={(date) => setForm((prev) => ({ ...prev, date }))}
                  placeholder="Select date"
                />
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    placeholder={
                      type === 'revenue' ? 'e.g., Salary' : 'e.g., Groceries'
                    }
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  >
                    <option value="" className="bg-zinc-800">
                      Select category
                    </option>
                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                        className="bg-zinc-800"
                      >
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, amount: e.target.value }))
                    }
                    className="w-full px-4 py-3.5 bg-zinc-800/50 border border-zinc-700 text-white placeholder-zinc-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition"
                  />
                </div>
                <motion.button
                  onClick={handleAdd}
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-gray-300 text-black font-semibold py-3.5 rounded-2xl hover:bg-zinc-200 transition-all shadow-lg hover:shadow-xl mt-2"
                >
                  {type === 'revenue' ? 'Add Revenue' : 'Add Expense'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default TransactionForm
