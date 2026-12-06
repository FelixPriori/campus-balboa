import styles from './styles.module.scss'
import { Markdown, type RichTextContent } from '@/app/_lib/markdown'

interface AboutProps {
  closed: string
  details: RichTextContent | null | undefined
  sectionTitle: string
  isClosed: boolean
}

export default function About({ details, closed, sectionTitle, isClosed }: AboutProps) {
  if (!details?.json && !isClosed) return null

  return (
    <section className={styles.aboutSection}>
      <div className={styles.content}>
        <h2>{sectionTitle}</h2>
        <div className={styles.card}>
          {details?.json && (
            <div className={styles.cardSection}>
              <Markdown content={details} />
            </div>
          )}
          {isClosed && (
            <div className={`${styles.cardSection} ${styles.closed}`}>
              <p>{closed}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
