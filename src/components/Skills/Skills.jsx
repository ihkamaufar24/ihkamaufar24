import { FiBox, FiTrendingUp, FiBarChart2, FiTool } from 'react-icons/fi'
import SectionWrapper from '../SectionWrapper/SectionWrapper'
import { skills } from '../../data/skills'
import styles from './Skills.module.css'

const categoryIcons = {
  product: FiBox,
  marketing: FiTrendingUp,
  data: FiBarChart2,
  tools: FiTool,
}

export default function Skills() {
  return (
    <SectionWrapper
      id="skills"
      title="Skills & Expertise"
      subtitle="A blend of product, marketing, and analytical skills developed over years of hands-on experience"
    >
      <div className={styles.grid}>
        {skills.map(({ category, icon, items }) => {
          const Icon = categoryIcons[icon]
          return (
            <div key={category} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  <Icon size={22} />
                </div>
                <h3 className={styles.cardTitle}>{category}</h3>
              </div>
              <div className={styles.tags}>
                {items.map((item) => (
                  <span key={item} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
