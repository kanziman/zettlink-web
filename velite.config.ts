import { defineConfig, defineCollection, s } from 'velite'

const notes = defineCollection({
  name: 'Note',
  pattern: '{YouTube,LinkedIn,Other,Zettlink}/*.md',
  schema: s
    .object({
      url: s.string(),
      title: s.string(),
      channel: s.string(),
      upload_date: s.string(),
      duration: s.string(),
      date_saved: s.string(),
      content_source: s.string(),
      raw_path: s.string().optional(),
      no_transcript: s.boolean().optional().default(false),
      tags: s.array(s.string()).default([]),
      body: s.markdown(),
    })
    .transform((data, { meta }) => {
      const parts = (meta.path as string).split('/')
      const slug = parts[parts.length - 1].replace(/\.md$/, '')
      const source_type = parts[0]
      const raw_path = data.raw_path || undefined
      return { ...data, raw_path, slug, source_type }
    }),
})

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { notes },
})
