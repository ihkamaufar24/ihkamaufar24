import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { socialLinks } from '../../data/socialLinks'
import styles from './Footer.module.css'

const iconMap = {
  linkedin: FiLinkedin,
  github: FiGithub,
  email: FiMail,
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.socials}>
          {socialLinks.map(({ name, url, icon }) => {
            const Icon = iconMap[icon]
            return (
              <a
                key={name}
                href={url}
                target={icon === 'email' ? undefined : '_blank'}
                rel={icon === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={name}
                className={styles.socialLink}
              >
                <Icon size={18} />
              </a>
            )
          })}
        </div>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} Ihkam Aufar Zuhairi. All rights reserved.
        </p>
        <p className={styles.credit}>
          Built with React + Vite
        </p>
      </div>
    </footer>
  )
}
