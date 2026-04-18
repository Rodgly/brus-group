import { useEffect } from 'react'
import { useBrusStore } from '../store/taskStore'
import TaskCard from '../components/TaskCard'
import { Trash2 } from 'lucide-react'

export default function TrashView() {
  const trashTasks = useBrusStore(s => s.trash())
  const purgeOldTrash = useBrusStore(s => s.purgeOldTrash)

  useEffect(() => {
    purgeOldTrash()
  }, [purgeOldTrash])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Trash</h1>
        <p className="text-sm text-brus-muted mt-1">
          Items auto-delete after 30 days
        </p>
      </div>

      {trashTasks.length > 0 ? (
        <div className="space-y-2">
          {trashTasks.map(task => (
            <TaskCard key={task.id} task={task} showRestore />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-brus-muted">
          <Trash2 size={48} strokeWidth={1} className="mb-4 opacity-40" />
          <p className="text-lg font-display">Trash is empty</p>
        </div>
      )}

      <div className="h-36" />
    </div>
  )
}
