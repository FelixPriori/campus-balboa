import type { MetadataRoute } from 'next'
import { getAllEventSlugs } from '@/app/_lib/api'
import { EVENT_SEGMENTS, SITE_URL } from '@/i18n'
import { isPast } from 'date-fns'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getAllEventSlugs()

  const homepageEntries = ['fr', 'en'].map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 1,
  }))

  const eventEntries = events.flatMap(({ sys, slug, startDate, endDate }) => {
    // slug is stored as '/year/slug-name' e.g. '/2024/extracurriculaire-olga'
    if (!slug) return []
    const [, year, slugName] = slug.split('/')
    if (!year || !slugName) return []

    // Same rule as the events pages: past once the last day is over
    const lastDay = endDate ?? startDate
    const isPastEvent = lastDay ? isPast(new Date(lastDay)) : false

    return ['fr', 'en'].map((locale) => ({
      url: `${SITE_URL}/${locale}/${EVENT_SEGMENTS[locale as keyof typeof EVENT_SEGMENTS]}/${year}/${slugName}`,
      // When the page content last changed, not when the event happens
      ...(sys.publishedAt ? { lastModified: new Date(sys.publishedAt) } : {}),
      // Past events rarely change and should rank below upcoming ones
      changeFrequency: isPastEvent ? ('yearly' as const) : ('weekly' as const),
      priority: isPastEvent ? 0.4 : 0.8,
    }))
  })

  const eventsListingEntries = ['fr', 'en'].map((locale) => ({
    url: `${SITE_URL}/${locale}/${EVENT_SEGMENTS[locale as keyof typeof EVENT_SEGMENTS]}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const staticPageEntries = [
    { url: `${SITE_URL}/en/privacy`, locale: 'en' },
    { url: `${SITE_URL}/fr/confidentialite`, locale: 'fr' },
  ].map(({ url }) => ({
    url,
    lastModified: new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [...homepageEntries, ...eventsListingEntries, ...staticPageEntries, ...eventEntries]
}
