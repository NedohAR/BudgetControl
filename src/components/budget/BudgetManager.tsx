import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  useAddBudgetLimit,
  useUpdateBudgetLimit,
  useDeleteBudgetLimit,
  useGetBudgetLimitsByAccount,
  type IBudgetLimit,
} from '../../store/budgetLimitStore'
import { useSelectedAccountId } from '../../store/accountStore'
import {
  useSelectedCurrency,
  useExchangeRates,
} from '../../store/currencyStore'
import { Modal } from '../ui/Modal'
import BudgetForm from './BudgetForm'
import BudgetItem from './BudgetItem'

interface BudgetManagerProps {
  isOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  onOpen?: () => void
}

const BudgetManager = ({
  isOpen: controlledIsOpen,
  onOpenChange,
  onOpen,
}: BudgetManagerProps = {}) => {
  const selectedAccountId = useSelectedAccountId()
  const addBudgetLimit = useAddBudgetLimit()
  const updateBudgetLimit = useUpdateBudgetLimit()
  const deleteBudgetLimit = useDeleteBudgetLimit()
  const getBudgetLimitsByAccount = useGetBudgetLimitsByAccount()
  const selectedCurrency = useSelectedCurrency()
  const exchangeRates = useExchangeRates()

  const [internalShowManager, setInternalShowManager] = useState(false)
  const showManager =
    controlledIsOpen !== undefined ? controlledIsOpen : internalShowManager

  const handleOpen = () => {
    if (controlledIsOpen === undefined) {
      setInternalShowManager(true)
    }
    onOpenChange?.(true)
    onOpen?.()
  }

  const handleClose = () => {
    if (controlledIsOpen === undefined) {
      setInternalShowManager(false)
    }
    onOpenChange?.(false)
    setShowAddForm(false)
    setEditingBudget(null)
    setForm({ category: '', limit: '', period: 'monthly' })
  }
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingBudget, setEditingBudget] = useState<IBudgetLimit | null>(null)
  const [form, setForm] = useState({
    category: '',
    limit: '',
    period: 'monthly' as 'monthly' | 'yearly',
  })

  const accountBudgets = selectedAccountId
    ? getBudgetLimitsByAccount(selectedAccountId)
    : []

  const handleAddBudget = () => {
    if (!form.category || !form.limit || !selectedAccountId) return
    const limit = Number(form.limit)
    if (!limit || limit <= 0) return

    addBudgetLimit(form.category, limit, form.period, selectedAccountId)
    setForm({ category: '', limit: '', period: 'monthly' })
    setShowAddForm(false)
  }

  const handleUpdateBudget = () => {
    if (!editingBudget || !form.category || !form.limit) return
    const limit = Number(form.limit)
    if (!limit || limit <= 0) return

    updateBudgetLimit(editingBudget.id, limit, form.period)
    setEditingBudget(null)
    setForm({ category: '', limit: '', period: 'monthly' })
    setShowAddForm(false)
  }

  const handleEditClick = (budget: IBudgetLimit) => {
    setEditingBudget(budget)
    setForm({
      category: budget.category,
      limit: budget.limit.toString(),
      period: budget.period,
    })
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingBudget(null)
    setForm({ category: '', limit: '', period: 'monthly' })
  }

  const handleFormChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: field === 'period' ? (value as 'monthly' | 'yearly') : value,
    }))
  }

  return (
    <>
      <motion.button
        onClick={handleOpen}
        whileTap={{ scale: 0.95 }}
        className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-300 hover:text-white transition-all text-sm flex items-center gap-2"
        title="Budget Limits"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h11.25c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
          />
        </svg>
        Budgets
      </motion.button>

      <Modal
        isOpen={showManager}
        onClose={handleClose}
        title="Budget Limits"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setShowAddForm(true)
                setEditingBudget(null)
                setForm({ category: '', limit: '', period: 'monthly' })
              }}
              className="text-xs px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"
            >
              + Add
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto">
            <div className="space-y-4">
              {showAddForm && (
                <BudgetForm
                  form={form}
                  editingBudget={!!editingBudget}
                  onFormChange={handleFormChange}
                  onSubmit={
                    editingBudget ? handleUpdateBudget : handleAddBudget
                  }
                  onCancel={handleCancel}
                />
              )}

              <div className="space-y-2">
                {accountBudgets.length === 0 ? (
                  <p className="text-zinc-600 text-sm py-4 text-center">
                    No budget limits set
                  </p>
                ) : (
                  accountBudgets.map((budget) => (
                    <BudgetItem
                      key={budget.id}
                      budget={budget}
                      selectedCurrency={selectedCurrency}
                      exchangeRates={exchangeRates}
                      onEdit={() => handleEditClick(budget)}
                      onDelete={() => deleteBudgetLimit(budget.id)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default BudgetManager
