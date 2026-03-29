export function TimelineItem({
  company,
  role,
  location,
  period,
  intro,
  blocks = [],
  backendContribution,
}) {
  return (
    <article className="timeline-item">
      <header className="timeline-item__header">
        <h3 className="timeline-item__role">{role}</h3>
        <div className="timeline-item__company">{company}</div>
        <div className="timeline-item__meta">
          {period}
          {location ? ` · ${location}` : ""}
        </div>
      </header>
      {intro ? <p className="timeline-item__intro">{intro}</p> : null}
      {blocks.map((block) => (
        <div key={block.title} className="timeline-block">
          <h4 className="timeline-block__title">{block.title}</h4>
          <ul className="timeline-block__list">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      {backendContribution ? (
        <div className="timeline-block">
          <h4 className="timeline-block__title">{backendContribution.title}</h4>
          <ul className="timeline-block__list">
            {backendContribution.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  )
}
