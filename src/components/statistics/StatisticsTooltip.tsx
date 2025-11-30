import { formatCurrency } from '../../utils/currency'

interface StatisticsTooltipProps {
  active?: boolean
  payload?: Array<{
    name: string
    value: number
    color: string
  }>
  label?: string
  selectedCurrency: string
  exchangeRates: Record<string, number>
}

const StatisticsTooltip = ({
  active,
  payload,
  label,
  selectedCurrency,
  exchangeRates,
}: StatisticsTooltipProps) => {
  if (!active || !payload || !payload.length) {
    return null
  }

  return (
    <div className="bg-zinc-900/95 backdrop-blur-xl border border-zinc-700/50 rounded-xl p-4 shadow-2xl">
      {label && (
        <p className="text-white font-semibold mb-3 text-sm border-b border-zinc-700/50 pb-2">
          {label}
        </p>
      )}
      <div className="space-y-2">
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-2 rounded-lg bg-zinc-800/50"
          >
            <div
              className="w-4 h-4 rounded-full shadow-lg"
              style={{ backgroundColor: entry.color }}
            />
            <div className="flex-1">
              <p className="text-zinc-400 text-xs">{entry.name}</p>
              <p className="text-white font-semibold text-sm">
                {formatCurrency(
                  entry.value || 0,
                  selectedCurrency,
                  exchangeRates
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatisticsTooltip

