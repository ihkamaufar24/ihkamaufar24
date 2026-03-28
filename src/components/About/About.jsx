import { FiAward, FiBookOpen, FiUsers } from 'react-icons/fi'
import SectionWrapper from '../SectionWrapper/SectionWrapper'
import styles from './About.module.css'

const highlights = [
  {
    icon: FiBookOpen,
    title: 'Education',
    text: 'Management, Universitas Indonesia',
  },
  {
    icon: FiAward,
    title: 'Certifications',
    text: 'Google Ads Display, Video & Analytics',
  },
  {
    icon: FiUsers,
    title: 'Leadership',
    text: 'President, Rumah Kepemimpinan',
  },
]

export default function About() {
  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="Product leader with a passion for building impactful digital experiences"
    >
      <div className={styles.grid}>
        <div className={styles.bio}>
          <p>
            I'm a product and digital strategy professional based in Indonesia with
            over 8 years of experience across product management, digital marketing,
            and business development. My journey has taken me from cyber intelligence
            to leading product teams at some of Indonesia's most innovative companies.
          </p>
          <p>
            Currently, I serve as Managing Partner at <strong>Haratech</strong> and
            Head of Product at <strong>Udang.id</strong>, where I drive product strategy
            and customer experience initiatives. Previously, I led product teams at
            Blibli and Optimasi.ai, managed digital campaigns at iProspect, and
            provided decision science consulting.
          </p>
          <p>
            I believe in continuous learning and servant leadership. As former President
            of Rumah Kepemimpinan and active in BEM UI, I'm passionate about
            developing future leaders and giving back to the community.
          </p>
        </div>

        <div className={styles.highlights}>
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className={styles.card}>
              <div className={styles.cardIcon}>
                <Icon size={24} />
              </div>
              <div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
