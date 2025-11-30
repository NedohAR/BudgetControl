import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import StatisticsTooltip from './StatisticsTooltip'
import { formatCurrency } from '../../utils/currency'
import type { MonthlyData } from '../../utils/statistics'

interface RevenueExpensesChartProps {
  data: MonthlyData[]
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const RevenueExpensesChart = ({
  data,
  selectedCurrency,
  exchangeRates,
}: RevenueExpensesChartProps) => {
  return (
    <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 border border-zinc-800 shadow-xl">
      <div className="mb-6">
        <h4 className="text-xl font-bold text-white mb-1">
          Revenue and Expenses by Month
        </h4>
        <p className="text-sm text-zinc-400">
          Compare monthly income and spending
        </p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            barCategoryGap="20%"
          >
            <defs>
              <linearGradient
                id="revenueBarGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#22c55e" stopOpacity={1} />
                <stop
                  offset="50%"
                  stopColor="#22c55e"
                  stopOpacity={0.9}
                />
                <stop
                  offset="100%"
                  stopColor="#16a34a"
                  stopOpacity={0.85}
                />
              </linearGradient>
              <linearGradient
                id="expenseBarGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                <stop
                  offset="50%"
                  stopColor="#ef4444"
                  stopOpacity={0.9}
                />
                <stop
                  offset="100%"
                  stopColor="#dc2626"
                  stopOpacity={0.85}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#3f3f46"
              strokeOpacity={0.3}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              stroke="#71717a"
              style={{ fontSize: '12px' }}
              tick={{ fill: '#a1a1aa' }}
              axisLine={false}
            />
            <YAxis
              stroke="#71717a"
              style={{ fontSize: '12px' }}
              tick={{ fill: '#a1a1aa' }}
              tickFormatter={(value) =>
                formatCurrency(value, selectedCurrency, exchangeRates)
              }
              axisLine={false}
            />
            <Tooltip
              content={
                <StatisticsTooltip
                  selectedCurrency={selectedCurrency}
                  exchangeRates={exchangeRates}
                />
              }
              labelStyle={{ color: '#71717a' }}
            />
            <Legend
              wrapperStyle={{ color: '#a1a1aa', paddingTop: '20px' }}
              iconType="circle"
              iconSize={8}
            />
            <Bar
              dataKey="revenue"
              fill="url(#revenueBarGradient)"
              name="Revenue"
              radius={[12, 12, 0, 0]}
              animationDuration={800}
            />
            <Bar
              dataKey="expenses"
              fill="url(#expenseBarGradient)"
              name="Expenses"
              radius={[12, 12, 0, 0]}
              animationDuration={800}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueExpensesChart

