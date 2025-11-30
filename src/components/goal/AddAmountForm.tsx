interface AddAmountFormProps {
  amount: string
  onAmountChange: (value: string) => void
  onConfirm: () => void
  onCancel: () => void
}

const AddAmountForm = ({
  amount,
  onAmountChange,
  onConfirm,
  onCancel,
}: AddAmountFormProps) => {
  return (
    <div className="mt-3 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
      <label className="block text-xs text-zinc-400 mb-2">Add Amount</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => onAmountChange(e.target.value)}
        placeholder="0"
        className="w-full mb-2 px-3 py-2 bg-zinc-700/50 border border-zinc-600 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        autoFocus
      />
      <div className="flex gap-2">
        <button
          onClick={onConfirm}
          className="flex-1 px-3 py-2 bg-zinc-700 hover:bg-zinc-600 text-white text-sm rounded-lg transition font-medium"
        >
          Add
        </button>
        <button
          onClick={onCancel}
          className="flex-1 px-3 py-2 bg-zinc-700 text-zinc-300 text-sm rounded-lg hover:bg-zinc-600 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export default AddAmountForm
