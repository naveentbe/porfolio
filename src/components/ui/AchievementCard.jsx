function parseAchievement(text) {
  const match = text.match(/^(.+?)\s*[–—-]\s*(.+)$/)
  if (match) {
    return { title: match[1].trim(), detail: match[2].trim() }
  }
  return { title: text.trim(), detail: null }
}

function AwardIcon() {
  return (
    <svg className="achievement-card__svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.5a.56.56 0 011.04 0l2.13 5.11c.08.2.25.33.47.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 00-.18.56l1.28 5.38c.12.49-.44.88-.84.61l-4.73-2.89a.57.57 0 00-.59 0l-4.72 2.89c-.4.27-.96-.12-.84-.61l1.28-5.39a.56.56 0 00-.18-.56l-4.2-3.6a.56.56 0 01.32-.99l5.52-.44a.56.56 0 00.47-.35L11.48 3.5z"
      />
    </svg>
  )
}

export function AchievementCard({ text }) {
  const { title, detail } = parseAchievement(text)

  return (
    <article className="achievement-card">
      <div className="achievement-card__accent" aria-hidden="true" />
      <div className="achievement-card__icon-wrap">
        <AwardIcon />
      </div>
      <div className="achievement-card__content">
        <h3 className="achievement-card__title">{title}</h3>
        {detail ? <p className="achievement-card__detail">{detail}</p> : null}
      </div>
    </article>
  )
}
