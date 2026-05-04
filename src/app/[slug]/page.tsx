import { notFound } from 'next/navigation'
import { getAllNotes, getNoteBySlug, loadRawTranscript } from '@/lib/notes'
import TranscriptViewer from '@/components/TranscriptViewer'

type Props = { params: Promise<{ slug: string }> }

function decodeSlug(raw: string) {
  return decodeURIComponent(raw)
}

export function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const note = getNoteBySlug(decodeSlug(slug))
  return { title: note ? `${note.title} — Zettlink` : 'Not Found' }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params
  const note = getNoteBySlug(decodeSlug(slug))
  if (!note) notFound()

  const rawTranscript = note.raw_path ? loadRawTranscript(note.raw_path) : undefined

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <a href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-6 inline-block">
        ← 목록으로
      </a>

      <div className="mb-2 flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
          {note.source_type}
        </span>
        <span className="text-xs text-gray-300">·</span>
        <span className="text-xs text-gray-400">{note.date_saved}</span>
      </div>

      <h1 className="text-2xl font-bold mb-2">{note.title}</h1>
      <p className="text-sm text-gray-500 mb-4">
        {note.channel} · {note.upload_date} · {note.duration}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {note.tags.map((tag) => (
          <a
            key={tag}
            href={`/?tag=${encodeURIComponent(tag)}`}
            className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs hover:bg-blue-100"
          >
            #{tag}
          </a>
        ))}
      </div>

      <div
        className="prose prose-sm max-w-none mb-8"
        dangerouslySetInnerHTML={{ __html: note.body as string }}
      />

      {rawTranscript && <TranscriptViewer transcript={rawTranscript} />}

      <div className="mt-8 pt-6 border-t">
        <a
          href={note.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline text-sm"
        >
          원본 보기 →
        </a>
      </div>
    </div>
  )
}
