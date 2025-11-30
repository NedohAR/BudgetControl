import { motion, AnimatePresence } from 'framer-motion'
import {
  useSelectedCurrency,
  useExchangeRates,
} from '../../store/currencyStore'
import { formatCurrency } from '../../utils/currency'

export interface ITransaction {
  id: string
  title: string
  amount: number
  date: string
  category: string
  accountId: string
}

interface TransactionListProps {
  transactions: ITransaction[]
  allTransactions: ITransaction[]
  onRemove: (id: string) => void
  onEdit?: (transaction: ITransaction) => void
  amountPrefix: '+' | '-'
}

const TransactionList = ({
  transactions,
  allTransactions,
  onRemove,
  onEdit,
  amountPrefix,
}: TransactionListProps) => {
  const selectedCurrency = useSelectedCurrency()
  const exchangeRates = useExchangeRates()
  return (
    <div className="space-y-2 max-h-60 overflow-y-auto">
      <AnimatePresence initial={false}>
        {transactions.length === 0 ? (
          <motion.p
            className="text-zinc-600 text-sm py-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {allTransactions.length === 0
              ? 'No transactions'
              : 'No transactions matching filters'}
          </motion.p>
        ) : (
          transactions.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="group flex justify-between items-center bg-zinc-800/30 hover:bg-zinc-800/50 p-4 rounded-2xl transition"
            >
              <div className="flex-1">
                <p className="font-medium text-white">{item.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 bg-zinc-700/50 rounded-md text-zinc-400">
                    {item.category}
                  </span>
                  <p className="text-xs text-zinc-500">{item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-semibold text-zinc-300">
                  {amountPrefix}
                  {formatCurrency(item.amount, selectedCurrency, exchangeRates)}
                </p>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  {onEdit && (
                    <motion.button
                      onClick={() => onEdit(item)}
                      whileTap={{ scale: 0.9 }}
                      className="text-zinc-500 hover:text-zinc-400 transition p-1"
                      title="Edit"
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
                          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                        />
                      </svg>
                    </motion.button>
                  )}
                  <motion.button
                    onClick={() => onRemove(item.id)}
                    whileTap={{ scale: 0.9 }}
                    className="text-zinc-500 hover:text-zinc-400 transition p-1"
                    title="Delete"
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
                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                      />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  )
}

export default TransactionList
