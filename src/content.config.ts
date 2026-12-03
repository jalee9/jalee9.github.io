// Content collections: each folder in src/content is one kind of content.
// To add something new, add one Markdown file to the right folder.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const fieldNotes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/field-notes',
    // URL = file name without the leading date: 2026-04-15-the-door.md -> /field-notes/the-door/
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // "month" when only the month is known (shows "April 2026")
    datePrecision: z.enum(['day', 'month']).default('day'),
    source: z.enum(['Site', 'LinkedIn']).default('Site'),
    tags: z.array(z.string()).default([]),
    originalUrl: z.string().url().optional(),
    coverRemote: z.string().optional(),
    coverAlt: z.string().optional(),
    status: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    thread: z.enum(['design', 'ai', 'lead']),
    kind: z.string(),
    course: z.string(),
    date: z.string().default(''),
    sortDate: z.coerce.date(),
    featured: z.boolean().default(false),
    summary: z.string(),
    takeaways: z.array(z.string()),
    practice: z.string(),
    frameworks: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    date: z.string(),
    sortDate: z.coerce.date(),
    type: z.string(),
    category: z.enum(['conference', 'workshop', 'students']),
    audience: z.string().default(''),
    summary: z.string(),
    points: z.array(z.string()).default([]),
    downloads: z.array(z.object({ label: z.string(), file: z.string() })).default([]),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    order: z.number().default(1),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    cardImage: z.string(),
    cardImageAlt: z.string(),
    credits: z.string(),
    format: z.string(),
    role: z.string(),
    launch: z.string(),
    college: z.string(),
    challenge: z.array(z.string()),
    outcomes: z.array(z.string()),
    workflow: z.array(z.object({ title: z.string(), text: z.string() })),
    modules: z.array(z.object({ title: z.string(), tags: z.array(z.string()).default([]) })).default([]),
    modulesNote: z.string().optional(),
    showcase: z.object({
      title: z.string(),
      text: z.string(),
      url: z.string().url(),
      linkLabel: z.string(),
      stats: z.array(z.object({ n: z.string(), label: z.string() })),
      shots: z.array(z.object({ src: z.string(), alt: z.string(), title: z.string(), caption: z.string() })),
    }).optional(),
    next: z.array(z.string()).default([]),
    nextTitle: z.string().optional(),
    reflection: z.string().optional(),
  }),
});

export const collections = { 'field-notes': fieldNotes, research, talks, courses };
