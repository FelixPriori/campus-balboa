import EventCard from '../../_components/EventCard'
import { getSectionEvents, type SectionEventData } from '@/app/_lib/api'
import { Suspense } from 'react'
import Fallback from './Fallback'
import styles from './styles.module.scss'
import { PageSectionProps } from '@/app/_types/sections'
import Link from 'next/link'
import { EVENT_SEGMENTS } from '@/i18n'
import { getDictionary } from '@/app/dictionaries'
import { getEventHref } from '@/app/_util/navigationUtils'
import { isPast } from 'date-fns'

const byStartDate = (a: SectionEventData, b: SectionEventData) =>
  new Date(a.startDate).getTime() - new Date(b.startDate).getTime()

// Same rule as the events page: an event is past once its end date has passed
const hasEnded = (e: SectionEventData) => {
  const lastDay = e.endDate || e.startDate
  return lastDay ? isPast(new Date(lastDay)) : false
}

export default async function Events({ id, title, anchor, helpText, locale, preview }: PageSectionProps) {
  const [eventsCollection, dict] = await Promise.all([
    getSectionEvents(id, locale, preview),
    getDictionary(locale),
  ])

  // Soonest first for upcoming, most recent first for past
  const upcomingEvents = eventsCollection.filter((e) => !hasEnded(e)).sort(byStartDate)
  const pastEvents = eventsCollection.filter(hasEnded).sort((a, b) => byStartDate(b, a))

  const renderCards = (events: SectionEventData[], headingLevel: 'h3' | 'h4') =>
    events.map((e) => (
      <EventCard
        key={e.sys.id}
        dark={e.dark}
        title={e.title}
        tagline={e.tagline}
        image={e.image}
        href={getEventHref(e.slug, locale)}
        helpText={helpText}
        headingLevel={headingLevel}
      />
    ))

  return (
    <section id={anchor} className={styles.eventsSection}>
      <div className={styles.content}>
        <h2 className={styles.eventsTitle}>{title}</h2>
        <Suspense fallback={<Fallback />}>
          {upcomingEvents.length > 0 && (
            <div className={styles.eventsList}>{renderCards(upcomingEvents, 'h3')}</div>
          )}
          {pastEvents.length > 0 && (
            <div className={styles.pastEvents}>
              <h3 className={styles.pastEventsTitle}>{dict.EventsPage.pastEvents}</h3>
              <div className={styles.eventsList}>{renderCards(pastEvents, 'h4')}</div>
            </div>
          )}
        </Suspense>
        <Link href={`/${locale}/${EVENT_SEGMENTS[locale]}`} className={styles.allEventsLink}>
          {dict.EventsSection.viewAll}
        </Link>
      </div>
    </section>
  )
}
