const StatisticsEmptyState = () => {
  return (
    <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl p-12 border border-zinc-800 text-center">
      <div className="flex flex-col items-center gap-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-16 h-16 text-zinc-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13l4-4 4 4M3 17l4-4 4 4m5-9l4-4 4 4m-4 4l4 4 4-4M9 21h6"
          />
        </svg>
        <p className="text-zinc-500 text-lg">
          No data available for statistics
        </p>
        <p className="text-zinc-600 text-sm">
          Add transactions to see your financial analytics
        </p>
      </div>
    </div>
  )
}

export default StatisticsEmptyState

