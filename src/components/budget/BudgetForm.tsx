import { CATEGORY_LIST } from '../../constants/categories'

interface BudgetFormProps {
  form: {
    category: string
    limit: string
    period: 'monthly' | 'yearly'
  }
  editingBudget: boolean
  onFormChange: (field: string, value: string) => void
  onSubmit: () => void
  onCancel: () => void
}

const BudgetForm = ({
  form,
  editingBudget,
  onFormChange,
  onSubmit,
  onCancel,
}: BudgetFormProps) => {
  return (
    <div className="space-y-3 mb-4 p-4 bg-zinc-800/30 rounded-lg border border-zinc-700">
      <div>
        <label className="block text-xs text-zinc-400 mb-1">Category</label>
        <select
          value={form.category}
          onChange={(e) => onFormChange('category', e.target.value)}
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        >
          <option value="" className="bg-zinc-800">
            Select category
          </option>
          {CATEGORY_LIST.map((category) => (
            <option key={category} value={category} className="bg-zinc-800">
              {category}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs text-zinc-400 mb-1">Limit Amount</label>
        <input
          type="number"
          value={form.limit}
          onChange={(e) => onFormChange('limit', e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        />
      </div>
      <div>
        <label className="block text-xs text-zinc-400 mb-1">Period</label>
        <select
          value={form.period}
          onChange={(e) => onFormChange('period', e.target.value)}
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        >
          <option value="monthly" className="bg-zinc-800">
            Monthly
          </option>
          <option value="yearly" className="bg-zinc-800">
            Yearly
          </option>
        </select>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSubmit}
          className="flex-1 px-3 py-2 bg-gray-300 text-black text-sm rounded-lg hover:bg-zinc-200 transition font-medium"
        >
          {editingBudget ? 'Update' : 'Create'}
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

export default BudgetForm
