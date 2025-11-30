import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  useAccounts,
  useSelectedAccountId,
  useAddAccount,
  useUpdateAccount,
  useSetSelectedAccount,
  type IAccount,
} from '../../store/accountStore'
import { AlertModal, ConfirmModal, PromptModal } from '../ui/Modal'
import { ACCOUNT_COLORS } from '../../constants/accountColors'
import AccountForm from './AccountForm'
import AccountItem from './AccountItem'
import ScrollableContainer from './ScrollableContainer'
import { useAccountDeletion } from './useAccountDeletion'

interface AccountManagerProps {
  isOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  onOpen?: () => void
}

const AccountManager = ({
  isOpen: controlledIsOpen,
  onOpenChange,
  onOpen,
}: AccountManagerProps = {}) => {
  const accounts = useAccounts()
  const selectedAccountId = useSelectedAccountId()
  const addAccount = useAddAccount()
  const updateAccount = useUpdateAccount()
  const setSelectedAccount = useSetSelectedAccount()
  const { deleteAccountWithCleanup } = useAccountDeletion()

  const [internalShowManager, setInternalShowManager] = useState(false)
  const showManager =
    controlledIsOpen !== undefined ? controlledIsOpen : internalShowManager

  const handleToggle = () => {
    const newValue = !showManager
    if (controlledIsOpen === undefined) {
      setInternalShowManager(newValue)
    }
    onOpenChange?.(newValue)
    if (newValue) {
      onOpen?.()
    }
  }
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingAccount, setEditingAccount] = useState<IAccount | null>(null)
  const [form, setForm] = useState<{
    name: string
    color: string
    initialBalance: string
  }>({
    name: '',
    color: ACCOUNT_COLORS[0],
    initialBalance: '',
  })
  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean
    title: string
    message: string
  }>({ isOpen: false, title: '', message: '' })
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean
    title: string
    message: string
    onConfirm: () => void
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} })
  const [promptModal, setPromptModal] = useState<{
    isOpen: boolean
    title: string
    message: string
    onConfirm: (value: string) => void
    accounts?: IAccount[]
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    accounts: [],
  })

  const handleAddAccount = () => {
    if (!form.name.trim()) return
    const initialBalance = Number(form.initialBalance) || 0
    addAccount(form.name, form.color, initialBalance)
    setForm({ name: '', color: ACCOUNT_COLORS[0], initialBalance: '' })
    setShowAddForm(false)
  }

  const handleUpdateAccount = () => {
    if (!editingAccount || !form.name.trim()) return
    updateAccount(editingAccount.id, form.name, form.color)
    setEditingAccount(null)
    setForm({ name: '', color: ACCOUNT_COLORS[0], initialBalance: '' })
  }

  const handleDeleteAccount = (id: string) => {
    if (accounts.length <= 1) {
      setAlertModal({
        isOpen: true,
        title: 'Cannot Delete Account',
        message: 'You must have at least one account',
      })
      return
    }

    setConfirmModal({
      isOpen: true,
      title: 'Delete Account',
      message:
        'Are you sure you want to delete this account? All transactions, budgets, and savings goals will be deleted.',
      onConfirm: () => {
        deleteAccountWithCleanup(id, accounts, {
          onTransferNeeded: ({ totalInGoals, otherAccounts, onConfirm }) => {
            setPromptModal({
              isOpen: true,
              title: 'Transfer Savings Goals',
              message: `You have ${totalInGoals.toFixed(
                2
              )} in savings goals. Select account to transfer to:`,
              accounts: otherAccounts,
              onConfirm: (value) => {
                onConfirm(value)
                setPromptModal({ ...promptModal, isOpen: false })
              },
            })
          },
          onDeleteComplete: () => {
            setConfirmModal({ ...confirmModal, isOpen: false })
          },
        })
      },
    })
  }

  const handleEditClick = (account: IAccount) => {
    setEditingAccount(account)
    setForm({
      name: account.name,
      color: account.color,
      initialBalance: account.initialBalance.toString(),
    })
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingAccount(null)
    setForm({ name: '', color: ACCOUNT_COLORS[0], initialBalance: '' })
  }

  const handleFormChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  useEffect(() => {
    if (accounts.length === 0) {
      const defaultId = addAccount('Main Account', ACCOUNT_COLORS[0], 0)
      setSelectedAccount(defaultId)
    } else if (!selectedAccountId && accounts.length > 0) {
      setSelectedAccount(accounts[0].id)
    }
  }, [])

  return (
    <div className="relative">
      <motion.button
        onClick={handleToggle}
        whileTap={{ scale: 0.95 }}
        className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-300 hover:text-white transition-all text-sm flex items-center gap-2"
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
            d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 00-1.06.44z"
          />
        </svg>
        {selectedAccountId
          ? accounts.find((a) => a.id === selectedAccountId)?.name ||
            'Select Account'
          : 'Accounts'}
      </motion.button>

      <AnimatePresence>
        {showManager && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 right-0 w-80 bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-zinc-800 shadow-2xl z-50 max-h-[500px] min-h-[200px] flex flex-col"
          >
            <div className="p-4 shrink-0 border-b border-zinc-800">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-zinc-300">Accounts</h4>
                <button
                  onClick={() => {
                    setShowAddForm(true)
                    setEditingAccount(null)
                    setForm({
                      name: '',
                      color: ACCOUNT_COLORS[0],
                      initialBalance: '',
                    })
                  }}
                  className="text-xs px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 transition"
                >
                  + Add
                </button>
              </div>
            </div>

            <ScrollableContainer>
              <div className="p-4 pb-6">
                {showAddForm && (
                  <AccountForm
                    form={form}
                    editingAccount={editingAccount}
                    onFormChange={handleFormChange}
                    onSubmit={
                      editingAccount ? handleUpdateAccount : handleAddAccount
                    }
                    onCancel={handleCancel}
                  />
                )}

                <div className="space-y-2">
                  {accounts.map((account) => (
                    <AccountItem
                      key={account.id}
                      account={account}
                      isSelected={selectedAccountId === account.id}
                      canDelete={accounts.length > 1}
                      onSelect={() => {
                        setSelectedAccount(account.id)
                        if (controlledIsOpen === undefined) {
                          setInternalShowManager(false)
                        }
                        onOpenChange?.(false)
                      }}
                      onEdit={(e) => {
                        e.stopPropagation()
                        handleEditClick(account)
                      }}
                      onDelete={(e) => {
                        e.stopPropagation()
                        handleDeleteAccount(account.id)
                      }}
                    />
                  ))}
                </div>
              </div>
            </ScrollableContainer>
          </motion.div>
        )}
      </AnimatePresence>

      <AlertModal
        isOpen={alertModal.isOpen}
        onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
        title={alertModal.title}
        message={alertModal.message}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmVariant="danger"
        confirmText="Delete"
      />

      <PromptModal
        isOpen={promptModal.isOpen}
        onClose={() => setPromptModal({ ...promptModal, isOpen: false })}
        onConfirm={promptModal.onConfirm}
        title={promptModal.title}
        message={promptModal.message}
        options={
          promptModal.accounts?.map((acc) => ({
            label: acc.name,
            value: acc.id,
          })) || []
        }
      />
    </div>
  )
}

export default AccountManager
