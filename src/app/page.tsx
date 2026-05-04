import { Suspense } from 'react'
import { getAllNotes, getAllTags, getAllChannels, getAllSourceTypes } from '@/lib/notes'
import NoteList from '@/components/NoteList'
import SearchBox from '@/components/SearchBox'

export default function Home() {
  const notes = getAllNotes()
  const tags = getAllTags(notes)
  const channels = getAllChannels(notes)
  const sourceTypes = getAllSourceTypes(notes)

  return (
    <div className="container mx-auto px-4 py-8">
      <SearchBox />
      <Suspense fallback={<div className="text-sm text-gray-400">Loading...</div>}>
        <NoteList
          notes={notes}
          tags={tags}
          channels={channels}
          sourceTypes={sourceTypes}
        />
      </Suspense>
    </div>
  )
}
