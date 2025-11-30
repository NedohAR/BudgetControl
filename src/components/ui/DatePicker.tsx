import { useState, useRef, useEffect } from 'react'
import { DayPicker } from 'react-day-picker'
import { format } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import 'react-day-picker/dist/style.css'

interface DatePickerProps {
  value: string
  onChange: (date: string) => void
  placeholder?: string
  className?: string
  label?: string
}

const DatePicker = ({
  value,
  onChange,
  placeholder = 'Select date',
  className = '',
  label,
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    value ? new Date(value) : undefined
  )
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSelectedDate(value ? new Date(value) : undefined)
  }, [value])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    if (date) {
      onChange(format(date, 'yyyy-MM-dd'))
    } else {
      onChange('')
    }
    setIsOpen(false)
  }

  const displayValue = selectedDate
    ? format(selectedDate, 'dd MMM yyyy')
    : placeholder

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <label className="block text-sm text-zinc-400 mb-2">{label}</label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent transition text-left flex items-center justify-between ${
            !selectedDate ? 'text-zinc-500' : ''
          }`}
        >
          <span className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
              />
            </svg>
            {displayValue}
          </span>
          <div className="flex items-center gap-2">
            {selectedDate && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedDate(undefined)
                  onChange('')
                }}
                className="text-zinc-500 hover:text-zinc-300 transition p-1 rounded"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className={`w-4 h-4 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute top-full left-0 mt-2 z-50 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl p-4 min-w-[320px]"
            >
              <style>{`
                .rdp {
                  --rdp-cell-size: 40px;
                  --rdp-accent-color: #71717a;
                  --rdp-background-color: #27272a;
                  --rdp-accent-color-dark: #52525b;
                  --rdp-background-color-dark: #18181b;
                  --rdp-outline: 2px solid var(--rdp-accent-color);
                  --rdp-outline-selected: 2px solid var(--rdp-accent-color);
                  margin: 0;
                }
                
                .rdp-button_reset {
                  appearance: none;
                  position: relative;
                  margin: 0;
                  padding: 0;
                }
                
                .rdp-month {
                  margin: 0;
                }
                
                .rdp-table {
                  width: 100%;
                  max-width: 100%;
                  border-collapse: collapse;
                }
                
                .rdp-head_cell {
                  vertical-align: middle;
                  font-size: 0.75rem;
                  font-weight: 600;
                  text-align: center;
                  height: var(--rdp-cell-size);
                  padding: 0;
                  text-transform: uppercase;
                  color: #a1a1aa;
                  letter-spacing: 0.05em;
                }
                
                .rdp-cell {
                  width: var(--rdp-cell-size);
                  height: var(--rdp-cell-size);
                  text-align: center;
                  font-size: 0.875rem;
                  padding: 0;
                }
                
                .rdp-button {
                  border: 2px solid transparent;
                  background-color: transparent;
                  color: #e4e4e7;
                  width: 100%;
                  height: 100%;
                  border-radius: 0.5rem;
                  cursor: pointer;
                  transition: all 0.2s;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                
                .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
                  background-color: #27272a;
                  border-color: #3f3f46;
                }
                
                .rdp-day_selected,
                .rdp-day_selected:focus-visible,
                .rdp-day_selected:hover {
                  color: white;
                  opacity: 1;
                  background-color: #71717a;
                  border-color: #71717a;
                  font-weight: 600;
                }
                
                .rdp-day_today {
                  font-weight: 600;
                  color: #f4f4f5;
                }
                
                .rdp-day_today:not(.rdp-day_selected) {
                  border-color: #71717a;
                }
                
                .rdp-button[disabled] {
                  opacity: 0.3;
                  cursor: not-allowed;
                }
                
                .rdp-day_outside {
                  color: #52525b;
                }
                
                .rdp-caption {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 0.5rem 0.5rem 1rem 0.5rem;
                  color: #f4f4f5;
                  font-weight: 600;
                }
                
                .rdp-nav {
                  display: flex;
                  gap: 0.5rem;
                }
                
                .rdp-button_reset.rdp-nav_button {
                  padding: 0.5rem;
                  border-radius: 0.5rem;
                  color: #a1a1aa;
                  transition: all 0.2s;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                
                .rdp-button_reset.rdp-nav_button:hover {
                  background-color: #27272a;
                  color: #e4e4e7;
                }
                
                .rdp-caption_label {
                  font-size: 0.875rem;
                  font-weight: 600;
                  color: #f4f4f5;
                }
              `}</style>
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={handleSelect}
                modifiersClassNames={{
                  selected: 'rdp-day_selected',
                  today: 'rdp-day_today',
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DatePicker
