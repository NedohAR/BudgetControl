import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useUpdateRevenue, useUpdateExpenses } from '../../store/budgetStore'
import { useAccounts } from '../../store/accountStore'
import {
  CATEGORY_LIST,
  REVENUE_CATEGORY_LIST,
} from '../../constants/categories'
import { Modal } from '../ui/Modal'
import DatePicker from '../ui/DatePicker'
import type { ITransaction } from './TransactionList'

interface EditTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  transaction: ITransaction | null
}

const EditTransactionModal = ({
  isOpen,
  onClose,
  transaction,
}: EditTransactionModalProps) => {
  const updateRevenue = useUpdateRevenue()
  const updateExpenses = useUpdateExpenses()
  const accounts = useAccounts()

  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    accountId: '',
    date: '',
  })

  const type = transaction
    ? transaction.amount >= 0
      ? 'revenue'
      : 'expense'
    : 'revenue'
  const categories = type === 'revenue' ? REVENUE_CATEGORY_LIST : CATEGORY_LIST

  useEffect(() => {
    if (transaction) {
      setForm({
        title: transaction.title,
        amount: Math.abs(transaction.amount).toString(),
        category: transaction.category,
        accountId: transaction.accountId,
        date: transaction.date,
      })
    }
  }, [transaction, isOpen])

  const handleSubmit = () => {
    if (
      !transaction ||
      !form.title ||
      !form.amount ||
      !form.category ||
      !form.accountId
    )
      return
    const amount = Number(form.amount)
    if (!amount || amount <= 0) return

    if (type === 'revenue') {
      updateRevenue(
        transaction.id,
        form.title,
        amount,
        form.category,
        form.accountId,
        form.date
      )
    } else {
      updateExpenses(
        transaction.id,
        form.title,
        amount,
        form.category,
        form.accountId,
        form.date
      )
    }

    onClose()
  }

  if (!transaction) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Transaction">
      <div className="space-y-6">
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
            <label className="block text-sm text-zinc-400 mb-2">Category</label>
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
                <option key={category} value={category} className="bg-zinc-800">
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Amount</label>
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
        </div>

        <div className="flex gap-3 justify-end pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-lg hover:bg-zinc-700 transition"
          >
            Cancel
          </button>
          <motion.button
            onClick={handleSubmit}
            whileTap={{ scale: 0.97 }}
            className="px-4 py-2 bg-gray-300 text-black font-semibold rounded-lg hover:bg-zinc-200 transition-all shadow-lg"
          >
            Update Transaction
          </motion.button>
        </div>
      </div>
    </Modal>
  )
}

export default EditTransactionModal
