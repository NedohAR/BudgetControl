import { type IAccount } from '../../store/accountStore'
import { ACCOUNT_COLORS } from '../../constants/accountColors'

interface AccountFormProps {
  form: {
    name: string
    color: string
    initialBalance: string
  }
  editingAccount: IAccount | null
  onFormChange: (field: string, value: string) => void
  onSubmit: () => void
  onCancel: () => void
}

const AccountForm = ({
  form,
  editingAccount,
  onFormChange,
  onSubmit,
  onCancel,
}: AccountFormProps) => {
  return (
    <div className="space-y-3 mb-4">
      <div>
        <label className="block text-xs text-zinc-400 mb-1">Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => onFormChange('name', e.target.value)}
          placeholder="Account name"
          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
        />
      </div>
      {!editingAccount && (
        <div>
          <label className="block text-xs text-zinc-400 mb-1">
            Initial Balance
          </label>
          <input
            type="number"
            value={form.initialBalance}
            onChange={(e) => onFormChange('initialBalance', e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-700 text-white text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-600"
          />
        </div>
      )}
      <div>
        <label className="block text-xs text-zinc-400 mb-2">Color</label>
        <div className="flex gap-2 flex-wrap">
          {ACCOUNT_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => onFormChange('color', color)}
              className={`w-8 h-8 rounded-lg border-2 transition ${
                form.color === color
                  ? 'border-white scale-110'
                  : 'border-zinc-700 hover:border-zinc-600'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSubmit}
          className="flex-1 px-3 py-2 bg-gray-300 text-black text-sm rounded-lg hover:bg-zinc-200 transition font-medium"
        >
          {editingAccount ? 'Update' : 'Create'}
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

export default AccountForm
