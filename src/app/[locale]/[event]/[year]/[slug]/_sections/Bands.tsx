import styles from './styles.module.scss'
import { Band } from '@/app/_types/events'
import { PersonBlock, PERSON_VARIANT } from '../_components/PersonBlock'

interface BandsProps {
  bandsData: Band[]
  sectionTitle: string
}

export default function Bands({ bandsData, sectionTitle }: BandsProps) {
  return (
    <section className={styles.bandsSection}>
      <div className={styles.content}>
        <h2>{sectionTitle}</h2>
        <div className={styles.card}>
          <div className={styles.cardSection}>
            <div className={styles.bands}>
              {bandsData.map((band) => (
                <PersonBlock key={band.sys.id} {...band} variant={PERSON_VARIANT.DJ} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
