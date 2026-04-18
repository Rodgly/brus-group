import { Inbox, CalendarCheck, Lightbulb, CheckCircle2, Trash2, Bell, Zap } from 'lucide-react'
import type { ViewName } from '../types'
import { useBrusStore } from '../store/taskStore'

const navItems: { view: ViewName; label: string; icon: typeof Inbox }[] = [
  { view: 'today', label: 'Today', icon: Zap },
  { view: 'inbox', label: 'Inbox', icon: Inbox },
  { view: 'ideas', label: 'Ideas', icon: Lightbulb },
  { view: 'done', label: 'Done', icon: CheckCircle2 },
  { view: 'reminders', label: 'Reminders', icon: Bell },
  { view: 'trash', label: 'Trash', icon: Trash2 },
]

export default function NavBar() {
  const currentView = useBrusStore(s => s.currentView)
  const setView = useBrusStore(s => s.setView)
  const inboxCount = useBrusStore(s => s.inbox().length)

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-brus-surface border-t border-brus-border z-50 safe-bottom">
      <div className="max-w-lg mx-auto flex justify-around py-1">
        {navItems.map(({ view, label, icon: Icon }) => {
          const active = currentView === view
          return (
            <button
              key={view}
              onClick={() => setView(view)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors relative ${
                active
                  ? 'text-amber-400'
                  : 'text-brus-muted hover:text-brus-text'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.5} />
              <span className="text-[10px] mt-0.5 font-medium">{label}</span>
              {view === 'inbox' && inboxCount > 0 && (
                <span className="absolute -top-0.5 right-0.5 bg-amber-500 text-brus-bg text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {inboxCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
