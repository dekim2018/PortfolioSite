import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        order: z.number(),
        period: z.string(),
        role: z.string(),
        stack: z.array(z.string()),
        summary: z.string(),
        highlights: z.array(z.string()),
        github: z.string().optional(),
        demo: z.string().optional()
      })
    })
  }
})
