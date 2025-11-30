import type { FilterState } from '../components/transaction/TransactionFilters'
import type { ITransaction } from '../components/transaction/TransactionList'

export const filterTransactions = (
  transactions: ITransaction[],
  filters: FilterState
): ITransaction[] => {
  return transactions.filter((item) => {
    const matchesSearch =
      !filters.searchQuery ||
      item.title.toLowerCase().includes(filters.searchQuery.toLowerCase())

    const matchesCategory =
      !filters.category || item.category === filters.category

    const matchesAccount =
      !filters.accountId || item.accountId === filters.accountId

    const matchesDateRange =
      (!filters.dateFrom || item.date >= filters.dateFrom) &&
      (!filters.dateTo || item.date <= filters.dateTo)

    const matchesAmountRange =
      (!filters.amountMin || item.amount >= Number(filters.amountMin)) &&
      (!filters.amountMax || item.amount <= Number(filters.amountMax))

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAccount &&
      matchesDateRange &&
      matchesAmountRange
    )
  })
}
