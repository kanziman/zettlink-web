'use client'

import { useEffect, useRef, useState } from 'react'

interface PagefindResult {
  url: string
  meta: { title: string }
  excerpt: string
}

export default function SearchBox() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PagefindResult[]>([])
  const pagefindRef = useRef<any>(null)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const timer = setTimeout(async () => {
      try {
        if (!pagefindRef.current) {
          // @ts-expect-error - pagefind.js is generated at postbuild, not resolvable at compile time
          pagefindRef.current = await import('/pagefind/pagefind.js')
          await pagefindRef.current.init()
        }
        const search = await pagefindRef.current.search(query)
        const data: PagefindResult[] = await Promise.all(
          search.results.slice(0, 10).map((r: any) => r.data())
        )
        setResults(data)
      } catch {
        setResults([])
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="relative mb-6">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="노트 검색..."
        className="w-full px-4 py-2 border rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {results.length > 0 && (
        <div className="absolute z-10 w-full bg-white border rounded-lg shadow-lg mt-1 max-h-72 overflow-y-auto">
          {results.map((r, i) => (
            <a
              key={i}
              href={r.url}
              className="block px-4 py-3 hover:bg-gray-50 border-b last:border-0"
            >
              <div className="font-medium text-sm text-gray-900">{r.meta.title}</div>
              <div
                className="text-xs text-gray-500 mt-0.5 line-clamp-1"
                dangerouslySetInnerHTML={{ __html: r.excerpt }}
              />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
