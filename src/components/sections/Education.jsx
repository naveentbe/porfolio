import { profile } from "../../data/profile"
import { Section } from "../layout/Section"

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card-grid">
        {profile.education.map((edu) => (
          <article key={edu.school} className="card">
            <h3 className="card__title">{edu.degree}</h3>
            <p className="card__meta">
              {edu.school} · {edu.period}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}
