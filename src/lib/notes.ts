import { notes } from '#site/content'
import type { Note } from '#site/content'
import { readFileSync } from 'fs'
import { join } from 'path'

export type { Note }

export function getAllNotes(): Note[] {
  return [...notes].sort((a, b) => b.date_saved.localeCompare(a.date_saved))
}

export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find((n) => n.slug === slug)
}

export function loadRawTranscript(rawPath: string): string | undefined {
  try {
    return readFileSync(join(process.cwd(), 'content', rawPath), 'utf-8')
  } catch {
    return undefined
  }
}

export function getAllTags(noteList: Note[]): string[] {
  const tags = new Set<string>()
  noteList.forEach((n) => n.tags.forEach((t) => tags.add(t)))
  return Array.from(tags).sort()
}

export function getAllChannels(noteList: Note[]): string[] {
  const channels = new Set<string>()
  noteList.forEach((n) => channels.add(n.channel))
  return Array.from(channels).sort()
}

export function getAllSourceTypes(noteList: Note[]): string[] {
  const types = new Set<string>()
  noteList.forEach((n) => types.add(n.source_type))
  return Array.from(types).sort()
}
