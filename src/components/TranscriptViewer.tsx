'use client'

import { useState } from 'react'

export default function TranscriptViewer({ transcript }: { transcript: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border rounded-lg">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 text-left text-sm font-medium flex items-center justify-between hover:bg-gray-50 rounded-lg"
      >
        <span>대본 보기</span>
        <span className="text-gray-400 text-xs">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="border-t px-4 pb-4 pt-3">
          <pre className="whitespace-pre-wrap text-xs text-gray-700 font-sans leading-relaxed max-h-96 overflow-y-auto">
            {transcript}
          </pre>
        </div>
      )}
    </div>
  )
}
