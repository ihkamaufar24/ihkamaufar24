import { FiMail, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi'
import SectionWrapper from '../SectionWrapper/SectionWrapper'
import { socialLinks } from '../../data/socialLinks'
import styles from './Contact.module.css'

const iconMap = {
  linkedin: FiLinkedin,
  github: FiGithub,
  email: FiMail,
}

export default function Contact() {
  return (
    <SectionWrapper
      id="contact"
      title="Get In Touch"
      subtitle="I'm always open to new opportunities, collaborations, and conversations"
    >
      <div className={styles.content}>
        <p className={styles.message}>
          Whether you have a project in mind, want to discuss product strategy,
          or simply want to say hello — feel free to reach out. I'd love to hear
          from you!
        </p>

        <a
          href="mailto:ihkamaufar@gmail.com"
          className={styles.cta}
        >
          <FiSend size={18} />
          Say Hello
        </a>

        <div className={styles.socials}>
          {socialLinks.map(({ name, url, icon }) => {
            const Icon = iconMap[icon]
            return (
              <a
                key={name}
                href={url}
                target={icon === 'email' ? undefined : '_blank'}
                rel={icon === 'email' ? undefined : 'noopener noreferrer'}
                className={styles.socialLink}
              >
                <Icon size={20} />
                <span>{name}</span>
              </a>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
