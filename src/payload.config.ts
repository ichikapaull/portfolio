import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { CalloutBlock } from '@/payload/blocks/Callout'
import { CodeBlock } from '@/payload/blocks/Code'
import { DividerBlock } from '@/payload/blocks/Divider'
import { EmbedBlock } from '@/payload/blocks/Embed'
import { MediaBlock } from '@/payload/blocks/Media'
import { MermaidBlock } from '@/payload/blocks/Mermaid'
import { Categories } from '@/payload/collections/Categories'
import { Comments } from '@/payload/collections/Comments'
import { ExperienceEntries } from '@/payload/collections/ExperienceEntries'
import { Media } from '@/payload/collections/Media'
import { NowUpdates } from '@/payload/collections/NowUpdates'
import { Posts } from '@/payload/collections/Posts'
import { Projects } from '@/payload/collections/Projects'
import { Services } from '@/payload/collections/Services'
import { Tags } from '@/payload/collections/Tags'
import { Users } from '@/payload/collections/Users'
import { UsesEntries } from '@/payload/collections/UsesEntries'
import { NavigationSettings } from '@/payload/globals/NavigationSettings'
import { SiteSettings } from '@/payload/globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const serverURL = process.env.PAYLOAD_PUBLIC_SERVER_URL ?? process.env.SITE_URL ?? 'http://localhost:3000'

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '— Ilyas Dal CMS',
    },
  },
  routes: {
    admin: '/admin',
    api: '/cms-api',
    graphQL: '/cms-api/graphql',
    graphQLPlayground: '/cms-api/graphql-playground',
  },
  graphQL: {
    disable: true,
  },
  collections: [
    Users,
    Media,
    Projects,
    Posts,
    Categories,
    Tags,
    Comments,
    Services,
    ExperienceEntries,
    NowUpdates,
    UsesEntries,
  ],
  globals: [SiteSettings, NavigationSettings],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
      HorizontalRuleFeature(),
      BlocksFeature({
        blocks: [CalloutBlock, CodeBlock, DividerBlock, EmbedBlock, MediaBlock, MermaidBlock],
      }),
    ],
  }),
  localization: {
    locales: [
      { code: 'en', label: 'English' },
      { code: 'tr', label: 'Türkçe' },
    ],
    defaultLocale: 'en',
    fallback: false,
  },
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URL ?? 'postgresql://portfolio:portfolio@127.0.0.1:5432/portfolio',
      max: 8,
      connectionTimeoutMillis: 5000,
    },
    push: process.env.NODE_ENV !== 'production',
  }),
  cors: [serverURL],
  csrf: [serverURL],
  defaultDepth: 0,
  maxDepth: 2,
  secret: process.env.PAYLOAD_SECRET ?? 'development-only-payload-secret-change-me',
  serverURL,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
    strictDraftTypes: true,
  },
  jobs: {
    access: {
      run: ({ req }) => Boolean(req.user),
    },
  },
})
