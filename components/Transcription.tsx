'use client'

import { useEffect, useRef } from 'react'
import { TranscriptMessage } from '@/lib/types'

interface TranscriptionProps {
  messages: TranscriptMessage[]
  currentTime: number
  isLoading?: boolean
}

export default function Transcription({ messages, currentTime, isLoading }: TranscriptionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const activeMessageRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    // Auto-scroll to active message
    if (activeMessageRef.current && containerRef.current) {
      const container = containerRef.current
      const activeElement = activeMessageRef.current

      const containerRect = container.getBoundingClientRect()
      const activeRect = activeElement.getBoundingClientRect()

      if (activeRect.top < containerRect.top || activeRect.bottom > containerRect.bottom) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      }
    }
  }, [currentTime])

  const formatTimestamp = (seconds: number) => {
    return `[${Math.floor(seconds)}s]`
  }

  const getActiveMessageIndex = () => {
    // Find the most recent message based on current time
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].timestamp <= currentTime) {
        return i
      }
    }
    return -1
  }

  const activeIndex = getActiveMessageIndex()

  if (isLoading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Radio Transcription</h2>
        <div className="flex items-center justify-center h-48">
          <p className="text-gray-500 dark:text-gray-400">Loading transcript...</p>
        </div>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Radio Transcription</h2>
        <div className="flex items-center justify-center h-48">
          <p className="text-gray-500 dark:text-gray-400">Select an event to view transcription</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col h-full">
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Radio Transcription</h2>

      <div
        ref={containerRef}
        className="font-mono text-sm space-y-2 text-gray-600 dark:text-gray-300 overflow-y-auto pr-2 flex-grow"
        style={{ maxHeight: '400px' }}
      >
        {messages.map((msg, index) => {
          const isActive = index === activeIndex
          const isAircraftCallsign = !msg.isTower && msg.speaker !== 'TWR'

          return (
            <p
              key={index}
              ref={isActive ? activeMessageRef : null}
              className={`transition-all ${
                isActive
                  ? 'bg-primary/10 dark:bg-primary/20 -mx-2 px-2 py-1 rounded'
                  : ''
              }`}
            >
              <span className="text-gray-400 dark:text-gray-500">
                {formatTimestamp(msg.timestamp)}
              </span>{' '}
              {msg.isTower ? (
                <>
                  <span className="text-blue-400 dark:text-blue-300">{msg.speaker}:</span>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: msg.message.replace(
                        /\b([A-Z]{3}\d{2,4})\b/g,
                        '<span class="text-primary font-semibold">$1</span>'
                      ),
                    }}
                  />
                </>
              ) : (
                <>
                  <span className={isAircraftCallsign ? 'text-primary' : ''}>
                    {msg.speaker}:
                  </span>{' '}
                  {msg.message}
                </>
              )}
            </p>
          )
        })}
      </div>
    </div>
  )
}
