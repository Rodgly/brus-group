import { useBrusStore } from '../store/taskStore'
import TaskCard from '../components/TaskCard'
import type { SignalSlot } from '../types'

const slotConfig: { slot: SignalSlot; label: string; color: string; emoji: string }[] = [
  { slot: 'now', label: 'Now', color: 'border-red-500/40', emoji: '🔴' },
  { slot: 'next', label: 'Next', color: 'border-amber-500/40', emoji: '🟡' },
  { slot: 'after', label: 'After', color: 'border-green-500/40', emoji: '🟢' },
]

export default function TodayView() {
  const signals = useBrusStore(s => s.signals())
  const noiseList = useBrusStore(s => s.noise())

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Today</h1>
        <p className="text-sm text-brus-muted mt-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Signal slots */}
      <section>
        <h2 className="font-display text-lg text-amber-400 font-semibold mb-3 flex items-center gap-2">
          ⚡ Signals
          <span className="text-xs text-brus-muted font-normal font-body">
            {signals.length}/3
          </span>
        </h2>
        <div className="space-y-3">
          {slotConfig.map(({ slot, label, color, emoji }) => {
            const task = signals.find(t => t.signal_slot === slot)
            return (
              <div key={slot}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs">{emoji}</span>
                  <span className="text-xs text-brus-muted uppercase tracking-wider font-medium">
                    {label}
                  </span>
                </div>
                {task ? (
                  <TaskCard task={task} />
                ) : (
                  <div className={`border-2 border-dashed ${color} rounded-xl px-4 py-6 text-center`}>
                    <p className="text-sm text-brus-muted">
                      No {label.toLowerCase()} priority set
                    </p>
                    <p className="text-xs text-brus-muted/60 mt-1">
                      Capture a task with the mic or ✏️ button
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Noise bucket */}
      <section>
        <h2 className="font-display text-lg text-brus-muted font-semibold mb-3 flex items-center gap-2">
          📦 Noise
          <span className="text-xs text-brus-muted font-normal font-body">
            {noiseList.length}
          </span>
        </h2>
        {noiseList.length > 0 ? (
          <div className="space-y-2">
            {noiseList.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <div className="border border-brus-border rounded-xl px-4 py-4 text-center">
            <p className="text-sm text-brus-muted/60">No noise yet — focus on your signals</p>
          </div>
        )}
      </section>

      {/* Bottom spacing for FAB + nav */}
      <div className="h-36" />
    </div>
  )
}
