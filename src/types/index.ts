export type TaskCategory = 'signal' | 'noise' | 'idea'
export type SignalSlot = 'now' | 'next' | 'after'
export type TaskStatus = 'inbox' | 'active' | 'done' | 'trash'

export interface Task {
  id: string
  title: string
  category: TaskCategory | null
  status: TaskStatus
  signal_slot: SignalSlot | null
  priority: number
  notes: string
  deadline: string | null
  created_at: string
  updated_at: string
  completed_at: string | null
  deleted_at: string | null
  user_id: string
}

export interface Reminder {
  id: string
  title: string
  message: string
  time: string // HH:mm format
  days: number[] // 0=Sun, 1=Mon, ...6=Sat
  enabled: boolean
  user_id: string
  created_at: string
}

export type ViewName = 'today' | 'inbox' | 'ideas' | 'done' | 'trash' | 'reminders'

export const DEFAULT_REMINDERS: Omit<Reminder, 'id' | 'user_id' | 'created_at'>[] = [
  { title: 'Gym', message: 'Have you been to the gym yet?', time: '07:00', days: [1, 2, 3, 4, 5], enabled: true },
  { title: 'Reading', message: 'Time to read for 20 minutes', time: '21:00', days: [0, 1, 2, 3, 4, 5, 6], enabled: true },
  { title: 'Eating healthy', message: 'How\'s your eating today? Stay on track.', time: '12:00', days: [0, 1, 2, 3, 4, 5, 6], enabled: true },
  { title: 'Work check-in', message: 'How\'s your progress? Update your signals.', time: '14:00', days: [1, 2, 3, 4, 5], enabled: true },
]
