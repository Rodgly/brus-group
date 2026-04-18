import { useBrusStore } from './store/taskStore'
import NavBar from './components/NavBar'
import VoiceButton from './components/VoiceButton'
import TodayView from './views/TodayView'
import InboxView from './views/InboxView'
import IdeasView from './views/IdeasView'
import DoneView from './views/DoneView'
import TrashView from './views/TrashView'
import RemindersView from './views/RemindersView'
import type { TaskCategory } from './types'

const views = {
  today: TodayView,
  inbox: InboxView,
  ideas: IdeasView,
  done: DoneView,
  trash: TrashView,
  reminders: RemindersView,
}

export default function App() {
  const currentView = useBrusStore(s => s.currentView)
  const addTask = useBrusStore(s => s.addTask)

  const handleCapture = (text: string, category?: TaskCategory) => {
    addTask(text, category || null)
  }

  const View = views[currentView]

  return (
    <div className="min-h-screen bg-brus-bg">
      <main className="max-w-lg mx-auto px-4 pt-6 pb-4">
        <View />
      </main>
      <VoiceButton onCapture={handleCapture} />
      <NavBar />
    </div>
  )
}
