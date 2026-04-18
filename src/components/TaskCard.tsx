import { useState, useRef, useEffect } from 'react'
import { Check, Trash2, ChevronDown, ChevronUp, GripVertical, ArrowRight } from 'lucide-react'
import type { Task, SignalSlot } from '../types'
import { useBrusStore } from '../store/taskStore'

interface Props {
  task: Task
  showCategorize?: boolean
  showRestore?: boolean
}

export default function TaskCard({ task, showCategorize, showRestore }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [notes, setNotes] = useState(task.notes)
  const [deadline, setDeadline] = useState(task.deadline || '')
  const inputRef = useRef<HTMLInputElement>(null)

  const { updateTask, deleteTask, completeTask, uncompleteTask, restoreTask, categorize, assignSignal, permanentDelete } =
    useBrusStore()

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus()
  }, [editing])

  const handleSave = () => {
    updateTask(task.id, { title, notes, deadline: deadline || null })
    setEditing(false)
  }

  const slotLabel: Record<string, string> = { now: '🔴 Now', next: '🟡 Next', after: '🟢 After' }

  return (
    <div className={`bg-brus-card rounded-xl border border-brus-border overflow-hidden transition-all ${
      task.status === 'done' ? 'opacity-60' : ''
    }`}>
      <div className="flex items-center gap-3 px-4 py-3">
        {task.category === 'signal' && (
          <GripVertical size={16} className="text-brus-muted shrink-0 cursor-grab" />
        )}

        {task.status !== 'trash' && (
          <button
            onClick={() => task.status === 'done' ? uncompleteTask(task.id) : completeTask(task.id)}
            className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${
              task.status === 'done'
                ? 'bg-amber-500 border-amber-500'
                : 'border-brus-muted hover:border-amber-400'
            }`}
          >
            {task.status === 'done' && <Check size={12} className="text-brus-bg" />}
          </button>
        )}

        <div className="flex-1 min-w-0">
          {editing ? (
            <input
              ref={inputRef}
              value={title}
              onChange={e => setTitle(e.target.value)}
              onBlur={handleSave}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              className="w-full bg-transparent text-brus-text outline-none border-b border-amber-500/50"
            />
          ) : (
            <p
              className={`truncate cursor-pointer ${task.status === 'done' ? 'line-through' : ''}`}
              onClick={() => setEditing(true)}
            >
              {task.title}
            </p>
          )}
          {task.signal_slot && (
            <span className="text-xs text-amber-400/70">{slotLabel[task.signal_slot]}</span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {showRestore && (
            <button onClick={() => restoreTask(task.id)} className="p-1.5 text-amber-400 hover:bg-brus-surface rounded-lg">
              <ArrowRight size={16} />
            </button>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 text-brus-muted hover:text-brus-text rounded-lg"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-brus-border pt-3">
          {/* Notes */}
          <div>
            <label className="text-xs text-brus-muted uppercase tracking-wider">Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              onBlur={() => updateTask(task.id, { notes })}
              placeholder="Add notes..."
              className="w-full mt-1 bg-brus-surface rounded-lg p-2 text-sm text-brus-text outline-none resize-none min-h-[60px] border border-brus-border focus:border-amber-500/50"
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="text-xs text-brus-muted uppercase tracking-wider">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={e => {
                setDeadline(e.target.value)
                updateTask(task.id, { deadline: e.target.value || null })
              }}
              className="w-full mt-1 bg-brus-surface rounded-lg p-2 text-sm text-brus-text outline-none border border-brus-border focus:border-amber-500/50"
            />
          </div>

          {/* Signal slot assignment */}
          {task.category === 'signal' && task.status === 'active' && (
            <div>
              <label className="text-xs text-brus-muted uppercase tracking-wider">Priority Slot</label>
              <div className="flex gap-2 mt-1">
                {(['now', 'next', 'after'] as SignalSlot[]).map(slot => (
                  <button
                    key={slot}
                    onClick={() => assignSignal(task.id, slot)}
                    className={`flex-1 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                      task.signal_slot === slot
                        ? 'bg-amber-500 text-brus-bg'
                        : 'bg-brus-surface text-brus-muted hover:text-brus-text border border-brus-border'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categorize */}
          {showCategorize && (
            <div>
              <label className="text-xs text-brus-muted uppercase tracking-wider">Categorize</label>
              <div className="flex gap-2 mt-1">
                {(['signal', 'noise', 'idea'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => categorize(task.id, cat)}
                    className={`flex-1 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                      task.category === cat
                        ? 'bg-amber-500 text-brus-bg'
                        : 'bg-brus-surface text-brus-muted hover:text-brus-text border border-brus-border'
                    }`}
                  >
                    {cat === 'signal' ? '⚡ Signal' : cat === 'noise' ? '📦 Noise' : '💡 Idea'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-1">
            {task.status === 'trash' ? (
              <button
                onClick={() => permanentDelete(task.id)}
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 py-1 px-2 rounded-lg hover:bg-red-400/10"
              >
                <Trash2 size={14} /> Delete forever
              </button>
            ) : (
              <button
                onClick={() => deleteTask(task.id)}
                className="flex items-center gap-1 text-xs text-brus-muted hover:text-red-400 py-1 px-2 rounded-lg hover:bg-red-400/10"
              >
                <Trash2 size={14} /> Trash
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
