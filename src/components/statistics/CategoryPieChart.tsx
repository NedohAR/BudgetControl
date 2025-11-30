import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import StatisticsTooltip from './StatisticsTooltip'
import type { CategoryData } from '../../utils/statistics'

interface CategoryPieChartProps {
  data: CategoryData[]
  selectedCurrency: string
  exchangeRates: Record<string, number>
  gradientPrefix: string
}

const CategoryPieChart = ({
  data,
  selectedCurrency,
  exchangeRates,
  gradientPrefix,
}: CategoryPieChartProps) => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            {data.map((entry, index) => (
              <linearGradient
                key={`${gradientPrefix}-gradient-${index}`}
                id={`${gradientPrefix}Gradient-${index}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={entry.color}
                  stopOpacity={1}
                />
                <stop
                  offset="100%"
                  stopColor={entry.color}
                  stopOpacity={0.6}
                />
              </linearGradient>
            ))}
          </defs>
          <Pie
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data={data as any}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(props: { percent?: number }) => {
              if (props.percent && props.percent > 0.05) {
                return `${(props.percent * 100).toFixed(0)}%`
              }
              return ''
            }}
            outerRadius={95}
            innerRadius={40}
            paddingAngle={2}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell
                key={`${gradientPrefix}-cell-${index}`}
                fill={`url(#${gradientPrefix}Gradient-${index})`}
                stroke={entry.color}
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip
            content={
              <StatisticsTooltip
                selectedCurrency={selectedCurrency}
                exchangeRates={exchangeRates}
              />
            }
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CategoryPieChart

