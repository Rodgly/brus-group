import { useState } from 'react'
import { useBrusStore } from '../store/taskStore'
import { Bell, Plus, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import { DEFAULT_REMINDERS } from '../types'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function RemindersView() {
  const reminders = useBrusStore(s => s.reminders)
  const { addReminder, updateReminder, deleteReminder } = useBrusStore()
  const [adding, setAdding] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newMessage, setNewMessage] = useState('')
  const [newTime, setNewTime] = useState('09:00')
  const [newDays, setNewDays] = useState<number[]>([1, 2, 3, 4, 5])

  const handleAddDefaults = () => {
    DEFAULT_REMINDERS.forEach(r => addReminder(r))
  }

  const handleAdd = () => {
    if (!newTitle.trim()) return
    addReminder({
      title: newTitle.trim(),
      message: newMessage.trim(),
      time: newTime,
      days: newDays,
      enabled: true,
    })
    setNewTitle('')
    setNewMessage('')
    setNewTime('09:00')
    setNewDays([1, 2, 3, 4, 5])
    setAdding(false)
  }

  const toggleDay = (day: number) => {
    setNewDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day].sort()
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Reminders</h1>
        <p className="text-sm text-brus-muted mt-1">Daily nudges to keep you on track</p>
      </div>

      {reminders.length === 0 && !adding && (
        <div className="flex flex-col items-center justify-center py-12 text-brus-muted">
          <Bell size={48} strokeWidth={1} className="mb-4 opacity-40" />
          <p className="text-lg font-display mb-4">No reminders yet</p>
          <button
            onClick={handleAddDefaults}
            className="px-4 py-2 bg-amber-500 text-brus-bg rounded-lg text-sm font-medium hover:bg-amber-400 transition-colors"
          >
            Add default reminders
          </button>
        </div>
      )}

      {reminders.length > 0 && (
        <div className="space-y-3">
          {reminders.map(r => (
            <div key={r.id} className="bg-brus-card rounded-xl border border-brus-border p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium text-brus-heading">{r.title}</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateReminder(r.id, { enabled: !r.enabled })}
                    className={r.enabled ? 'text-amber-400' : 'text-brus-muted'}
                  >
                    {r.enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                  </button>
                  <button
                    onClick={() => deleteReminder(r.id)}
                    className="text-brus-muted hover:text-red-400 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-sm text-brus-muted">{r.message}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm text-amber-400 font-mono">{r.time}</span>
                <div className="flex gap-1">
                  {DAYS.map((d, i) => (
                    <span
                      key={d}
                      className={`text-[10px] px-1.5 py-0.5 rounded ${
                        r.days.includes(i)
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'text-brus-muted/40'
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add new reminder */}
      {adding ? (
        <div className="bg-brus-card rounded-xl border border-amber-500/30 p-4 space-y-3">
          <input
            autoFocus
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="Reminder name"
            className="w-full bg-brus-surface rounded-lg p-2 text-sm text-brus-text outline-none border border-brus-border focus:border-amber-500/50"
          />
          <input
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder="Notification message"
            className="w-full bg-brus-surface rounded-lg p-2 text-sm text-brus-text outline-none border border-brus-border focus:border-amber-500/50"
          />
          <input
            type="time"
            value={newTime}
            onChange={e => setNewTime(e.target.value)}
            className="bg-brus-surface rounded-lg p-2 text-sm text-brus-text outline-none border border-brus-border focus:border-amber-500/50"
          />
          <div className="flex gap-1">
            {DAYS.map((d, i) => (
              <button
                key={d}
                onClick={() => toggleDay(i)}
                className={`text-xs px-2 py-1 rounded-lg transition-colors ${
                  newDays.includes(i)
                    ? 'bg-amber-500 text-brus-bg'
                    : 'bg-brus-surface text-brus-muted border border-brus-border'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 py-2 bg-amber-500 text-brus-bg rounded-lg text-sm font-medium hover:bg-amber-400 transition-colors"
            >
              Save
            </button>
            <button
              onClick={() => setAdding(false)}
              className="flex-1 py-2 bg-brus-surface text-brus-muted rounded-lg text-sm border border-brus-border hover:text-brus-text transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        reminders.length > 0 && (
          <button
            onClick={() => setAdding(true)}
            className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-brus-border rounded-xl text-brus-muted hover:text-amber-400 hover:border-amber-500/30 transition-colors"
          >
            <Plus size={18} /> Add reminder
          </button>
        )
      )}

      <div className="h-36" />
    </div>
  )
}
