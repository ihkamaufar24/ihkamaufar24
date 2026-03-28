import { FiExternalLink } from 'react-icons/fi'
import SectionWrapper from '../SectionWrapper/SectionWrapper'
import { projects } from '../../data/projects'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      subtitle="Key projects and initiatives I've led and contributed to"
    >
      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.card}>
            <div className={styles.cardContent}>
              <div className={styles.cardTop}>
                <h3 className={styles.title}>{project.title}</h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`Visit ${project.title}`}
                  >
                    <FiExternalLink size={18} />
                  </a>
                )}
              </div>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
