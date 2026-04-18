import { useBrusStore } from '../store/taskStore'
import TaskCard from '../components/TaskCard'
import { Lightbulb } from 'lucide-react'

export default function IdeasView() {
  const ideas = useBrusStore(s => s.ideas())

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brus-heading">Ideas</h1>
        <p className="text-sm text-brus-muted mt-1">
          Concepts and thoughts to develop later
        </p>
      </div>

      {ideas.length > 0 ? (
        <div className="space-y-3">
          {ideas.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-brus-muted">
          <Lightbulb size={48} strokeWidth={1} className="mb-4 opacity-40" />
          <p className="text-lg font-display">No ideas yet</p>
          <p className="text-sm mt-1 opacity-60">Capture a thought with the mic</p>
        </div>
      )}

      <div className="h-36" />
    </div>
  )
}
