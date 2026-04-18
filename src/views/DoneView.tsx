import { useBrusStore } from '../store/taskStore'
import TaskCard from '../components/TaskCard'
import { CheckCircle2 } from 'lucide-react'

export default function DoneView() {
  const doneTasks = useBrusStore(s => s.done())

  const today = new Date().toDateString()
  const todayTasks = doneTasks.filter(t => t.completed_at && new Date(t.completed_at).toDateString() === today)
  const olderTasks = doneTasks.filter(t => !t.completed_at || new Date(t.completed_at).toDateString() !== today)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Done</h1>
        <p className="text-sm text-brus-muted mt-1">
          {doneTasks.length} completed task{doneTasks.length !== 1 ? 's' : ''}
        </p>
      </div>

      {doneTasks.length > 0 ? (
        <>
          {todayTasks.length > 0 && (
            <section>
              <h2 className="text-sm text-amber-400 font-medium mb-2">Today</h2>
              <div className="space-y-2">
                {todayTasks.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>
          )}
          {olderTasks.length > 0 && (
            <section>
              <h2 className="text-sm text-brus-muted font-medium mb-2">Earlier</h2>
              <div className="space-y-2">
                {olderTasks.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-brus-muted">
          <CheckCircle2 size={48} strokeWidth={1} className="mb-4 opacity-40" />
          <p className="text-lg font-display">Nothing done yet</p>
          <p className="text-sm mt-1 opacity-60">Complete a signal to see it here</p>
        </div>
      )}

      <div className="h-36" />
    </div>
  )
}
