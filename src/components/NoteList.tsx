'use client'

import { useSearchParams } from 'next/navigation'
import type { Note } from '@/lib/notes'
import NoteCard from './NoteCard'
import FilterBar from './FilterBar'

interface Props {
  notes: Note[]
  tags: string[]
  channels: string[]
  sourceTypes: string[]
}

export default function NoteList({ notes, tags, channels, sourceTypes }: Props) {
  const searchParams = useSearchParams()

  const selectedTag = searchParams.get('tag')
  const selectedChannel = searchParams.get('channel')
  const selectedSource = searchParams.get('source')

  const filtered = notes.filter((note) => {
    if (selectedTag && !note.tags.includes(selectedTag)) return false
    if (selectedChannel && note.channel !== selectedChannel) return false
    if (selectedSource && note.source_type !== selectedSource) return false
    return true
  })

  return (
    <div>
      <FilterBar tags={tags} channels={channels} sourceTypes={sourceTypes} />
      <p className="text-xs text-gray-400 mb-4">{filtered.length}개 노트</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </div>
    </div>
  )
}
