'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'

interface Props {
  tags: string[]
  channels: string[]
  sourceTypes: string[]
}

export default function FilterBar({ tags, channels, sourceTypes }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selected = {
    tag: searchParams.get('tag'),
    channel: searchParams.get('channel'),
    source: searchParams.get('source'),
  }

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    const qs = params.toString()
    router.push(qs ? `${pathname}?${qs}` : pathname)
  }

  const hasFilter = selected.tag || selected.channel || selected.source

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {sourceTypes.map((s) => (
        <button
          key={s}
          onClick={() => setParam('source', selected.source === s ? null : s)}
          className={`px-3 py-1 rounded-full text-xs border transition-colors ${
            selected.source === s
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-gray-300 text-gray-600 hover:border-blue-400'
          }`}
        >
          {s}
        </button>
      ))}

      <select
        value={selected.channel ?? ''}
        onChange={(e) => setParam('channel', e.target.value || null)}
        className="px-2 py-1 rounded border text-xs text-gray-600 bg-white"
      >
        <option value="">전체 채널</option>
        {channels.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={selected.tag ?? ''}
        onChange={(e) => setParam('tag', e.target.value || null)}
        className="px-2 py-1 rounded border text-xs text-gray-600 bg-white"
      >
        <option value="">전체 태그</option>
        {tags.map((t) => (
          <option key={t} value={t}>#{t}</option>
        ))}
      </select>

      {hasFilter && (
        <button
          onClick={() => router.push(pathname)}
          className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600 hover:bg-gray-200"
        >
          초기화
        </button>
      )}
    </div>
  )
}
