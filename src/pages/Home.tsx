import { useState } from 'react'
import TransactionHistory from '../components/transaction/TransactionHistory'
import TransactionForm from '../components/transaction/TransactionForm'
import BudgetBalance from '../components/budget/BudgetBalance'
import BudgetTitle from '../components/ui/BudgetTitle'
import EditTransactionModal from '../components/transaction/EditTransactionModal'
import { useNavigate } from 'react-router-dom'
import type { ITransaction } from '../components/transaction/TransactionList'

const Home = () => {
  const navigate = useNavigate()
  const [openPopup, setOpenPopup] = useState<
    'accounts' | 'budgets' | 'goals' | null
  >(null)
  const [editingTransaction, setEditingTransaction] =
    useState<ITransaction | null>(null)

  return (
    <>
      <div className="relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-700/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-600/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <BudgetTitle openPopup={openPopup} onOpenPopupChange={setOpenPopup} />

          <BudgetBalance
            onShowStatistics={() => navigate('/statistics')}
            openPopup={openPopup}
            onOpenPopupChange={setOpenPopup}
          />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-12 space-y-8">
        <TransactionForm />

        <TransactionHistory
          onEditTransaction={(transaction) =>
            setEditingTransaction(transaction)
          }
        />
      </div>

      <EditTransactionModal
        isOpen={!!editingTransaction}
        onClose={() => setEditingTransaction(null)}
        transaction={editingTransaction}
      />
    </>
  )
}

export default Home
