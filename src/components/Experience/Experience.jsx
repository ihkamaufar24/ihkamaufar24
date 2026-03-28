import { FiBriefcase } from 'react-icons/fi'
import SectionWrapper from '../SectionWrapper/SectionWrapper'
import { experiences } from '../../data/experience'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      subtitle="A journey across product management, digital marketing, and business strategy"
    >
      <div className={styles.timeline}>
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right}`}
          >
            <div className={styles.dot}>
              <FiBriefcase size={14} />
            </div>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={`${styles.period} ${exp.current ? styles.current : ''}`}>
                  {exp.period}
                </span>
              </div>
              <h3 className={styles.role}>{exp.role}</h3>
              <p className={styles.company}>{exp.company}</p>
              <p className={styles.description}>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
