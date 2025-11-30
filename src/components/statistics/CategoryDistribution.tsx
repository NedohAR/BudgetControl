import CategoryPieChart from './CategoryPieChart'
import CategoryLegend from './CategoryLegend'
import type { CategoryData } from '../../utils/statistics'

interface CategoryDistributionProps {
  revenueData: CategoryData[]
  expensesData: CategoryData[]
  selectedCurrency: string
  exchangeRates: Record<string, number>
  hasRevenue: boolean
  hasExpenses: boolean
}

const CategoryDistribution = ({
  revenueData,
  expensesData,
  selectedCurrency,
  exchangeRates,
  hasRevenue,
  hasExpenses,
}: CategoryDistributionProps) => {
  return (
    <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 border border-zinc-800 shadow-xl">
      <div className="mb-6 text-center">
        <h4 className="text-xl font-bold text-white mb-1">
          Distribution by Category
        </h4>
        <p className="text-sm text-zinc-400">
          Visual breakdown of your income and expenses
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hasRevenue && (
          <div>
            <h5 className="text-md font-semibold text-zinc-300 mb-4 text-center">
              Revenue
            </h5>
            <CategoryPieChart
              data={revenueData}
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
              gradientPrefix="revenue"
            />
            <CategoryLegend
              categories={revenueData}
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
            />
          </div>
        )}

        {hasExpenses && (
          <div>
            <h5 className="text-md font-semibold text-zinc-300 mb-4 text-center">
              Expenses
            </h5>
            <CategoryPieChart
              data={expensesData}
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
              gradientPrefix="expense"
            />
            <CategoryLegend
              categories={expensesData}
              selectedCurrency={selectedCurrency}
              exchangeRates={exchangeRates}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryDistribution

