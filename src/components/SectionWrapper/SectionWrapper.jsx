import { useScrollReveal } from '../../hooks/useScrollReveal'
import styles from './SectionWrapper.module.css'

export default function SectionWrapper({ id, title, subtitle, children }) {
  const ref = useScrollReveal()

  return (
    <section id={id} className={styles.section}>
      <div className={`${styles.container} reveal`} ref={ref}>
        {title && (
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            <div className={styles.divider} />
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
