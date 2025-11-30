import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  useAddSavingsGoal,
  useUpdateSavingsGoal,
  useDeleteSavingsGoal,
  useGetSavingsGoalsByAccount,
  type ISavingsGoal,
} from '../../store/savingsGoalStore'
import { useSelectedAccountId } from '../../store/accountStore'
import {
  useSelectedCurrency,
  useExchangeRates,
} from '../../store/currencyStore'
import { Modal, AlertModal } from '../ui/Modal'
import SavingsGoalForm from './SavingsGoalForm'
import SavingsGoalItem from './SavingsGoalItem'
import { useAddAmount } from './useAddAmount'

interface SavingsGoalManagerProps {
  isOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  onOpen?: () => void
}

const SavingsGoalManager = ({
  isOpen: controlledIsOpen,
  onOpenChange,
  onOpen,
}: SavingsGoalManagerProps = {}) => {
  const selectedAccountId = useSelectedAccountId()
  const addSavingsGoal = useAddSavingsGoal()
  const updateSavingsGoal = useUpdateSavingsGoal()
  const deleteSavingsGoal = useDeleteSavingsGoal()
  const getSavingsGoalsByAccount = useGetSavingsGoalsByAccount()
  const selectedCurrency = useSelectedCurrency()
  const exchangeRates = useExchangeRates()

  const accountGoals = selectedAccountId
    ? getSavingsGoalsByAccount(selectedAccountId)
    : []

  const { validateAndAddAmount } = useAddAmount({
    goals: accountGoals,
    onInsufficientBalance: () => {
      setAlertModal({
        isOpen: true,
        title: 'Insufficient Balance',
        message: 'Not enough balance in account',
      })
    },
  })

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
    setEditingGoal(null)
    setForm({ title: '', targetAmount: '', targetDate: '' })
    setAddingToGoalId(null)
    setAddAmount('')
  }
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState<ISavingsGoal | null>(null)
  const [addingToGoalId, setAddingToGoalId] = useState<string | null>(null)
  const [addAmount, setAddAmount] = useState('')
  const [form, setForm] = useState({
    title: '',
    targetAmount: '',
    targetDate: '',
  })
  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean
    title: string
    message: string
  }>({ isOpen: false, title: '', message: '' })

  const handleAddGoal = () => {
    if (!form.title || !form.targetAmount || !selectedAccountId) return
    const targetAmount = Number(form.targetAmount)
    if (!targetAmount || targetAmount <= 0) return

    addSavingsGoal(
      form.title,
      targetAmount,
      selectedAccountId,
      form.targetDate || undefined
    )
    setForm({ title: '', targetAmount: '', targetDate: '' })
    setShowAddForm(false)
  }

  const handleUpdateGoal = () => {
    if (!editingGoal || !form.title || !form.targetAmount) return
    const targetAmount = Number(form.targetAmount)
    if (!targetAmount || targetAmount <= 0) return

    updateSavingsGoal(
      editingGoal.id,
      form.title,
      targetAmount,
      form.targetDate || undefined
    )
    setEditingGoal(null)
    setForm({ title: '', targetAmount: '', targetDate: '' })
    setShowAddForm(false)
  }

  const handleEditClick = (goal: ISavingsGoal) => {
    setEditingGoal(goal)
    setForm({
      title: goal.title,
      targetAmount: goal.targetAmount.toString(),
      targetDate: goal.targetDate || '',
    })
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingGoal(null)
    setForm({ title: '', targetAmount: '', targetDate: '' })
  }

  const handleAddAmount = (goalId: string) => {
    setAddingToGoalId(goalId)
    setAddAmount('')
  }

  const handleConfirmAddAmount = () => {
    if (!addingToGoalId || !addAmount) return
    const amount = Number(addAmount)
    if (!amount || amount <= 0) return

    const result = validateAndAddAmount(addingToGoalId, amount)
    if (result.success) {
      setAddingToGoalId(null)
      setAddAmount('')
    }
  }

  const handleCancelAddAmount = () => {
    setAddingToGoalId(null)
    setAddAmount('')
  }

  const handleFormChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <motion.button
        onClick={handleOpen}
        whileTap={{ scale: 0.95 }}
        className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-300 hover:text-white transition-all text-sm flex items-center gap-2"
        title="Savings Goals"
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
            d="M21 12a2.25 2.25 0 00-2.25-2.25H15a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25h3.75A2.25 2.25 0 0021 18.75V12zM5.25 12a2.25 2.25 0 012.25-2.25H9a2.25 2.25 0 012.25 2.25v6.75A2.25 2.25 0 019 21H6.75A2.25 2.25 0 015.25 18.75V12zM12 9a2.25 2.25 0 012.25-2.25h3.75A2.25 2.25 0 0120.25 9v9.75A2.25 2.25 0 0118 21h-3.75A2.25 2.25 0 0112 18.75V9z"
          />
        </svg>
        Goals
      </motion.button>

      <Modal
        isOpen={showManager}
        onClose={handleClose}
        title="Savings Goals"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setShowAddForm(true)
                setEditingGoal(null)
                setForm({ title: '', targetAmount: '', targetDate: '' })
              }}
              className="text-xs px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"
            >
              + Add
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto">
            <div className="space-y-4">
              {showAddForm && (
                <SavingsGoalForm
                  form={form}
                  editingGoal={!!editingGoal}
                  onFormChange={handleFormChange}
                  onSubmit={editingGoal ? handleUpdateGoal : handleAddGoal}
                  onCancel={handleCancel}
                />
              )}

              <div className="space-y-3">
                {accountGoals.length === 0 ? (
                  <p className="text-zinc-600 text-sm py-4 text-center">
                    No savings goals set
                  </p>
                ) : (
                  accountGoals.map((goal) => (
                    <SavingsGoalItem
                      key={goal.id}
                      goal={goal}
                      selectedCurrency={selectedCurrency}
                      exchangeRates={exchangeRates}
                      isAddingAmount={addingToGoalId === goal.id}
                      addAmount={addAmount}
                      onAddAmount={() => handleAddAmount(goal.id)}
                      onEdit={() => handleEditClick(goal)}
                      onDelete={() => deleteSavingsGoal(goal.id)}
                      onAmountChange={setAddAmount}
                      onConfirmAddAmount={handleConfirmAddAmount}
                      onCancelAddAmount={handleCancelAddAmount}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <AlertModal
        isOpen={alertModal.isOpen}
        onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
        title={alertModal.title}
        message={alertModal.message}
      />
    </>
  )
}

export default SavingsGoalManager
