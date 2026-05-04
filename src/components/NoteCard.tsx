import Link from 'next/link'
import type { Note } from '@/lib/notes'

export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link href={`/${note.slug}`} className="block group">
      <div className="bg-white border rounded-lg p-4 h-full group-hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {note.source_type}
          </span>
          <span className="text-xs text-gray-400">{note.date_saved}</span>
        </div>
        <h2 className="font-semibold text-sm mb-2 line-clamp-2 text-gray-900">
          {note.title}
        </h2>
        <p className="text-xs text-gray-500 mb-3">
          {note.channel} · {note.duration}
        </p>
        <div className="flex flex-wrap gap-1">
          {note.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
              #{tag}
            </span>
          ))}
          {note.tags.length > 4 && (
            <span className="text-xs text-gray-400">+{note.tags.length - 4}</span>
          )}
        </div>
        {note.raw_path && (
          <p className="mt-2 text-xs text-green-600">대본 있음</p>
        )}
      </div>
    </Link>
  )
}
