export function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`.trim()} aria-labelledby={title ? `${id}-heading` : undefined}>
      <div className="section__inner">
        {title ? (
          <h2 id={`${id}-heading`} className="section__title">
            {title}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  )
}
