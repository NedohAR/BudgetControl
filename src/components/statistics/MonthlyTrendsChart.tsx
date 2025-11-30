import {
  AreaChart,
  Area,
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

interface MonthlyTrendsChartProps {
  data: MonthlyData[]
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const MonthlyTrendsChart = ({
  data,
  selectedCurrency,
  exchangeRates,
}: MonthlyTrendsChartProps) => {
  return (
    <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-6 border border-zinc-800 shadow-xl">
      <div className="mb-6">
        <h4 className="text-xl font-bold text-white mb-1">Monthly Trends</h4>
        <p className="text-sm text-zinc-400">
          Track revenue, expenses, and balance over time
        </p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="revenueAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#22c55e"
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor="#22c55e"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient
                id="expenseAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#ef4444"
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor="#ef4444"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient
                id="balanceAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#3b82f6"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="#3b82f6"
                  stopOpacity={0}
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
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={3}
              fill="url(#revenueAreaGradient)"
              name="Revenue"
              animationDuration={800}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#ef4444"
              strokeWidth={3}
              fill="url(#expenseAreaGradient)"
              name="Expenses"
              animationDuration={800}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#3b82f6"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              fill="url(#balanceAreaGradient)"
              name="Balance"
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default MonthlyTrendsChart

