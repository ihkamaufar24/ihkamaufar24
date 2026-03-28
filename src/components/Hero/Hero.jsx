import { FiLinkedin, FiGithub, FiMail, FiArrowDown } from 'react-icons/fi'
import { socialLinks } from '../../data/socialLinks'
import { scrollToSection } from '../../utils/smoothScroll'
import styles from './Hero.module.css'

const iconMap = {
  linkedin: FiLinkedin,
  github: FiGithub,
  email: FiMail,
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.greeting}>Hi, I'm</p>
          <h1 className={styles.name}>Ihkam Aufar Zuhairi</h1>
          <p className={styles.roles}>
            Managing Partner at Haratech &bull; Head of Product at Udang.id
          </p>
          <p className={styles.tagline}>
            Senior Product &mdash; Junior Learner, Always
          </p>

          <div className={styles.cta}>
            <button
              className={styles.btnPrimary}
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button
              className={styles.btnSecondary}
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>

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
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
        </div>

        <button
          className={styles.scrollDown}
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to about"
        >
          <FiArrowDown size={20} />
        </button>
      </div>
    </section>
  )
}
