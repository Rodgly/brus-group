import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task, Reminder, SignalSlot, TaskCategory, TaskStatus, ViewName } from '../types'

function uid(): string {
  return crypto.randomUUID()
}

function now(): string {
  return new Date().toISOString()
}

interface BrusState {
  tasks: Task[]
  reminders: Reminder[]
  currentView: ViewName
  userId: string

  setView: (v: ViewName) => void

  // Task CRUD
  addTask: (title: string, category?: TaskCategory | null) => Task
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  permanentDelete: (id: string) => void
  restoreTask: (id: string) => void
  completeTask: (id: string) => void
  uncompleteTask: (id: string) => void

  // Signal management
  assignSignal: (id: string, slot: SignalSlot) => void
  demoteToNoise: (id: string) => void
  promoteToSignal: (id: string) => void
  categorize: (id: string, category: TaskCategory) => void

  // Reminders
  addReminder: (r: Omit<Reminder, 'id' | 'user_id' | 'created_at'>) => void
  updateReminder: (id: string, updates: Partial<Reminder>) => void
  deleteReminder: (id: string) => void

  // Derived
  signals: () => Task[]
  noise: () => Task[]
  inbox: () => Task[]
  ideas: () => Task[]
  done: () => Task[]
  trash: () => Task[]

  // Maintenance
  purgeOldTrash: () => void
}

export const useBrusStore = create<BrusState>()(
  persist(
    (set, get) => ({
      tasks: [],
      reminders: [],
      currentView: 'today',
      userId: 'local',

      setView: (v) => set({ currentView: v }),

      addTask: (title, category = null) => {
        const task: Task = {
          id: uid(),
          title,
          category,
          status: category ? 'active' : 'inbox',
          signal_slot: null,
          priority: 0,
          notes: '',
          deadline: null,
          created_at: now(),
          updated_at: now(),
          completed_at: null,
          deleted_at: null,
          user_id: get().userId,
        }

        // If categorized as signal, auto-assign a slot
        if (category === 'signal') {
          const currentSignals = get().signals()
          if (currentSignals.length < 3) {
            const taken = new Set(currentSignals.map(t => t.signal_slot))
            const slots: SignalSlot[] = ['now', 'next', 'after']
            task.signal_slot = slots.find(s => !taken.has(s)) || 'after'
          } else {
            // Demote lowest priority signal to noise
            const sorted = [...currentSignals].sort((a, b) => {
              const order: Record<string, number> = { now: 0, next: 1, after: 2 }
              return (order[a.signal_slot || 'after'] || 2) - (order[b.signal_slot || 'after'] || 2)
            })
            const demoted = sorted[sorted.length - 1]
            set(state => ({
              tasks: state.tasks.map(t =>
                t.id === demoted.id
                  ? { ...t, category: 'noise' as TaskCategory, signal_slot: null, updated_at: now() }
                  : t
              ),
            }))
            task.signal_slot = 'after'
          }
        }

        set(state => ({ tasks: [...state.tasks, task] }))
        return task
      },

      updateTask: (id, updates) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, ...updates, updated_at: now() } : t
          ),
        })),

      deleteTask: (id) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, status: 'trash' as TaskStatus, deleted_at: now(), signal_slot: null, updated_at: now() } : t
          ),
        })),

      permanentDelete: (id) =>
        set(state => ({ tasks: state.tasks.filter(t => t.id !== id) })),

      restoreTask: (id) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, status: 'active' as TaskStatus, deleted_at: null, updated_at: now() } : t
          ),
        })),

      completeTask: (id) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id
              ? { ...t, status: 'done' as TaskStatus, completed_at: now(), signal_slot: null, updated_at: now() }
              : t
          ),
        })),

      uncompleteTask: (id) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id
              ? { ...t, status: 'active' as TaskStatus, completed_at: null, updated_at: now() }
              : t
          ),
        })),

      assignSignal: (id, slot) =>
        set(state => ({
          tasks: state.tasks.map(t => {
            if (t.id === id) return { ...t, category: 'signal' as TaskCategory, signal_slot: slot, status: 'active' as TaskStatus, updated_at: now() }
            // If another task had this slot, swap it out
            if (t.category === 'signal' && t.signal_slot === slot && t.status === 'active')
              return { ...t, signal_slot: null, updated_at: now() }
            return t
          }),
        })),

      demoteToNoise: (id) =>
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id
              ? { ...t, category: 'noise' as TaskCategory, signal_slot: null, updated_at: now() }
              : t
          ),
        })),

      promoteToSignal: (id) => {
        const currentSignals = get().signals()
        if (currentSignals.length >= 3) {
          // Demote the 'after' signal
          const afterTask = currentSignals.find(t => t.signal_slot === 'after')
          if (afterTask) {
            get().demoteToNoise(afterTask.id)
          }
        }
        const taken = new Set(get().signals().map(t => t.signal_slot))
        const slots: SignalSlot[] = ['now', 'next', 'after']
        const slot = slots.find(s => !taken.has(s)) || 'after'
        get().assignSignal(id, slot)
      },

      categorize: (id, category) => {
        if (category === 'signal') {
          get().promoteToSignal(id)
        } else {
          set(state => ({
            tasks: state.tasks.map(t =>
              t.id === id
                ? { ...t, category, signal_slot: null, status: 'active' as TaskStatus, updated_at: now() }
                : t
            ),
          }))
        }
      },

      addReminder: (r) =>
        set(state => ({
          reminders: [
            ...state.reminders,
            { ...r, id: uid(), user_id: get().userId, created_at: now() },
          ],
        })),

      updateReminder: (id, updates) =>
        set(state => ({
          reminders: state.reminders.map(r =>
            r.id === id ? { ...r, ...updates } : r
          ),
        })),

      deleteReminder: (id) =>
        set(state => ({
          reminders: state.reminders.filter(r => r.id !== id),
        })),

      // Derived data
      signals: () =>
        get()
          .tasks.filter(t => t.category === 'signal' && t.status === 'active')
          .sort((a, b) => {
            const order: Record<string, number> = { now: 0, next: 1, after: 2 }
            return (order[a.signal_slot || 'after'] || 2) - (order[b.signal_slot || 'after'] || 2)
          }),

      noise: () =>
        get().tasks.filter(t => t.category === 'noise' && t.status === 'active'),

      inbox: () =>
        get().tasks.filter(t => t.status === 'inbox'),

      ideas: () =>
        get().tasks.filter(t => t.category === 'idea' && t.status === 'active'),

      done: () =>
        get()
          .tasks.filter(t => t.status === 'done')
          .sort((a, b) => (b.completed_at || '').localeCompare(a.completed_at || '')),

      trash: () =>
        get()
          .tasks.filter(t => t.status === 'trash')
          .sort((a, b) => (b.deleted_at || '').localeCompare(a.deleted_at || '')),

      purgeOldTrash: () => {
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        set(state => ({
          tasks: state.tasks.filter(
            t => !(t.status === 'trash' && t.deleted_at && t.deleted_at < thirtyDaysAgo)
          ),
        }))
      },
    }),
    {
      name: 'brus-storage',
    }
  )
)
