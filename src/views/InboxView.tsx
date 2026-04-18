import { useBrusStore } from '../store/taskStore'
import TaskCard from '../components/TaskCard'
import { Inbox } from 'lucide-react'

export default function InboxView() {
  const inboxTasks = useBrusStore(s => s.inbox())

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Inbox</h1>
        <p className="text-sm text-brus-muted mt-1">
          Uncategorized captures — sort them into Signal, Noise, or Idea
        </p>
      </div>

      {inboxTasks.length > 0 ? (
        <div className="space-y-3">
          {inboxTasks.map(task => (
            <TaskCard key={task.id} task={task} showCategorize />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-brus-muted">
          <Inbox size={48} strokeWidth={1} className="mb-4 opacity-40" />
          <p className="text-lg font-display">Inbox zero</p>
          <p className="text-sm mt-1 opacity-60">All caught up</p>
        </div>
      )}

      <div className="h-36" />
    </div>
  )
}
