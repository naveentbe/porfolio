function splitIntoSkills(lines) {
  return lines
    .flatMap((line) => line.split(","))
    .map((s) => s.trim())
    .filter(Boolean)
}

export function SkillCard({ title, items }) {
  const skills = splitIntoSkills(items)

  return (
    <article className="skill-card">
      <header className="skill-card__header">
        <h3 className="skill-card__title">{title}</h3>
      </header>
      <div className="skill-card__chips">
        {skills.map((skill, index) => (
          <span key={`${title}-${index}-${skill}`} className="skill-card__chip">
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}
