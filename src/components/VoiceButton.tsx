import { useState } from 'react'
import { Mic, MicOff, Square, Loader2 } from 'lucide-react'
import { useVoice } from '../hooks/useVoice'
import type { TaskCategory } from '../types'

interface Props {
  onCapture: (text: string, category?: TaskCategory) => void
}

export default function VoiceButton({ onCapture }: Props) {
  const { state, transcript, interim, isSupported, startListening, stopListening, reset, setTranscript } = useVoice()
  const [showCategorize, setShowCategorize] = useState(false)
  const [textInput, setTextInput] = useState('')
  const [showTextInput, setShowTextInput] = useState(false)

  const capturedText = transcript || textInput

  const handleMicClick = () => {
    if (state === 'listening') {
      stopListening()
    } else {
      reset()
      setShowCategorize(false)
      startListening()
    }
  }

  const handleTextSubmit = () => {
    if (!textInput.trim()) return
    setShowCategorize(true)
    setShowTextInput(false)
  }

  const handleCategorize = (category: TaskCategory) => {
    if (capturedText.trim()) {
      onCapture(capturedText.trim(), category)
    }
    reset()
    setShowCategorize(false)
    setTextInput('')
  }

  const handleSendToInbox = () => {
    if (capturedText.trim()) {
      onCapture(capturedText.trim())
    }
    reset()
    setShowCategorize(false)
    setTextInput('')
  }

  // When voice finishes, show categorize
  if (state === 'done' && transcript && !showCategorize) {
    setShowCategorize(true)
  }

  return (
    <div className="fixed bottom-20 left-0 right-0 z-40 flex flex-col items-center pointer-events-none">
      {/* Categorize overlay */}
      {showCategorize && capturedText && (
        <div className="pointer-events-auto bg-brus-surface border border-brus-border rounded-2xl p-4 mx-4 mb-3 max-w-sm w-full shadow-2xl">
          <p className="text-sm text-brus-text mb-1 font-medium">Captured:</p>
          <input
            value={capturedText}
            onChange={e => transcript ? setTranscript(e.target.value) : setTextInput(e.target.value)}
            className="w-full bg-brus-card rounded-lg p-2 text-sm text-brus-heading border border-brus-border mb-3 outline-none focus:border-amber-500/50"
          />
          <p className="text-xs text-brus-muted mb-2">Is this a…</p>
          <div className="flex gap-2">
            <button
              onClick={() => handleCategorize('signal')}
              className="flex-1 py-2 bg-amber-500/20 text-amber-400 rounded-lg text-sm font-medium hover:bg-amber-500/30 transition-colors"
            >
              ⚡ Signal
            </button>
            <button
              onClick={() => handleCategorize('noise')}
              className="flex-1 py-2 bg-brus-card text-brus-muted rounded-lg text-sm font-medium hover:text-brus-text transition-colors border border-brus-border"
            >
              📦 Noise
            </button>
            <button
              onClick={() => handleCategorize('idea')}
              className="flex-1 py-2 bg-brus-card text-brus-muted rounded-lg text-sm font-medium hover:text-brus-text transition-colors border border-brus-border"
            >
              💡 Idea
            </button>
          </div>
          <button
            onClick={handleSendToInbox}
            className="w-full mt-2 py-1.5 text-xs text-brus-muted hover:text-brus-text transition-colors"
          >
            Just send to Inbox →
          </button>
        </div>
      )}

      {/* Listening indicator */}
      {state === 'listening' && (
        <div className="pointer-events-auto bg-brus-surface border border-amber-500/30 rounded-2xl p-3 mx-4 mb-3 max-w-sm w-full text-center">
          <div className="flex items-center justify-center gap-2 text-amber-400 mb-1">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Listening...</span>
          </div>
          {interim && (
            <p className="text-sm text-brus-muted italic">{interim}</p>
          )}
        </div>
      )}

      {/* Text input */}
      {showTextInput && (
        <div className="pointer-events-auto bg-brus-surface border border-brus-border rounded-2xl p-3 mx-4 mb-3 max-w-sm w-full">
          <form
            onSubmit={e => { e.preventDefault(); handleTextSubmit() }}
            className="flex gap-2"
          >
            <input
              autoFocus
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              placeholder="Type a task..."
              className="flex-1 bg-brus-card rounded-lg px-3 py-2 text-sm text-brus-text outline-none border border-brus-border focus:border-amber-500/50"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-amber-500 text-brus-bg rounded-lg text-sm font-medium hover:bg-amber-400 transition-colors"
            >
              Add
            </button>
          </form>
          <button
            onClick={() => setShowTextInput(false)}
            className="w-full mt-1 text-xs text-brus-muted hover:text-brus-text"
          >
            Cancel
          </button>
        </div>
      )}

      {/* FAB buttons */}
      <div className="pointer-events-auto flex gap-3">
        {/* Text input toggle */}
        {!showCategorize && state !== 'listening' && (
          <button
            onClick={() => setShowTextInput(!showTextInput)}
            className="w-12 h-12 rounded-full bg-brus-surface border border-brus-border flex items-center justify-center text-brus-muted hover:text-brus-text transition-all shadow-lg"
          >
            <span className="text-lg">✏️</span>
          </button>
        )}

        {/* Mic button */}
        {isSupported && !showCategorize && (
          <button
            onClick={handleMicClick}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${
              state === 'listening'
                ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                : 'bg-amber-500 hover:bg-amber-400'
            }`}
          >
            {state === 'listening' ? (
              <Square size={20} className="text-white" fill="white" />
            ) : state === 'done' ? (
              <Loader2 size={22} className="text-brus-bg animate-spin" />
            ) : (
              <Mic size={22} className="text-brus-bg" />
            )}
          </button>
        )}

        {!isSupported && !showCategorize && (
          <button
            disabled
            className="w-14 h-14 rounded-full bg-brus-surface border border-brus-border flex items-center justify-center opacity-50"
          >
            <MicOff size={22} className="text-brus-muted" />
          </button>
        )}
      </div>
    </div>
  )
}
