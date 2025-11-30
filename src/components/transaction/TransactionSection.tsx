import { type ITransaction } from './TransactionList'
import TransactionList from './TransactionList'

interface TransactionSectionProps {
  title: string
  transactions: ITransaction[]
  allTransactions: ITransaction[]
  onRemove: (id: string) => void
  onEdit?: (transaction: ITransaction) => void
  amountPrefix: '+' | '-'
  isLast?: boolean
}

const TransactionSection = ({
  title,
  transactions,
  allTransactions,
  onRemove,
  onEdit,
  amountPrefix,
  isLast = false,
}: TransactionSectionProps) => {
  return (
    <div className={isLast ? 'p-6' : 'p-6 border-b border-zinc-800'}>
      <div className="flex items-center gap-2 mb-4">
        <h4 className="font-semibold text-zinc-300">{title}</h4>
      </div>
      <TransactionList
        transactions={transactions}
        allTransactions={allTransactions}
        onRemove={onRemove}
        onEdit={onEdit}
        amountPrefix={amountPrefix}
      />
    </div>
  )
}

export default TransactionSection
