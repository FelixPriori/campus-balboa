'use client'
import styles from './styles.module.scss'
import { useMemo, useSyncExternalStore } from 'react'
import useMapSize from '@/app/_hooks/useMapSize'
import { PageSectionProps } from '@/app/_types/sections'
import { buildGoogleCalendarUrl } from './utils'

const MOBILE_QUERY = '(max-width: 576px)'

function subscribeToMobile(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function getIsMobile() {
  return window.matchMedia(MOBILE_QUERY).matches
}

interface CalendarProps extends PageSectionProps {
  iFrameTitle: string
  calendarEmbedTitle: string
}

export default function Calendar({
  title,
  anchor,
  locale,
  iFrameTitle,
  calendarEmbedTitle,
}: CalendarProps) {
  const mapSize = useMapSize()
  const isMobile = useSyncExternalStore(subscribeToMobile, getIsMobile, () => false)

  const mapUrl = useMemo(
    () => buildGoogleCalendarUrl({ title: calendarEmbedTitle, locale, isMobile }),
    [calendarEmbedTitle, locale, isMobile],
  )

  return (
    <section id={anchor} className={styles.calendarSection}>
      <div className={styles.text}>
        <h2>{title}</h2>
      </div>
      <div className={styles.calendarWrapper}>
        {!mapSize ? (
          <div role="status" aria-label={iFrameTitle} className={styles.spinner} />
        ) : (
          <iframe
            title={iFrameTitle}
            src={mapUrl}
            style={{ border: 0, width: '100%', height: '100%' }}
            width={mapSize.width}
            height={mapSize.height}
          />
        )}
      </div>
    </section>
  )
}
