import DatePicker from '../ui/DatePicker'

interface SavingsGoalFormProps {
  form: {
    title: string
    targetAmount: string
    targetDate: string
  }
  editingGoal: boolean
  onFormChange: (field: string, value: string) => void
  onSubmit: () => void
  onCancel: () => void
}

const SavingsGoalForm = ({
  form,
  editingGoal,
  onFormChange,
  onSubmit,
  onCancel,
}: SavingsGoalFormProps) => {
  return (
    <div className="space-y-3 mb-4 p-4 bg-zinc-800/30 rounded-lg border border-zinc-700">
      <div>
        <label className="block text-xs text-zinc-400 mb-1">Title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => onFormChange('title', e.target.value)}
          placeholder="Goal name"
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        />
      </div>
      <div>
        <label className="block text-xs text-zinc-400 mb-1">
          Target Amount
        </label>
        <input
          type="number"
          value={form.targetAmount}
          onChange={(e) => onFormChange('targetAmount', e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        />
      </div>
      <DatePicker
        label="Target Date (optional)"
        value={form.targetDate}
        onChange={(date) => onFormChange('targetDate', date)}
        placeholder="Select target date"
      />
      <div className="flex gap-2">
        <button
          onClick={onSubmit}
          className="flex-1 px-3 py-2 bg-gray-300 text-black text-sm rounded-lg hover:bg-zinc-200 transition font-medium"
        >
          {editingGoal ? 'Update' : 'Create'}
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-2 bg-zinc-800 text-zinc-300 text-sm rounded-lg hover:bg-zinc-700 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export default SavingsGoalForm
