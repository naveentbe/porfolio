import { profile } from "../../data/profile"
import { Section } from "../layout/Section"

export function Projects() {
  return (
    <Section id="projects" title="Project Experience">
      <div className="card-grid">
        {profile.projects.map((project) => (
          <article key={project.title} className="card">
            <h3 className="card__title">{project.title}</h3>
            <p className="card__meta">{project.subtitle}</p>
            <ul className="card__list">
              {project.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
