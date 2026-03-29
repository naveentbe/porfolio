import { profile } from "../../data/profile"
import { Button } from "../ui/Button"

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase()
}

export function Hero() {
  const { basics } = profile
  const initials = getInitials(basics.name)

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero__deco" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">Hi, I&apos;m</p>
          <h1 className="hero__name">{basics.name}</h1>
          <p className="hero__role">{basics.title}</p>
          <p className="hero__lede">{profile.summary[0]}</p>
          <div className="hero__meta">
            <span className="hero__meta-item">
              <span aria-hidden="true">📍</span>
              {basics.location}
            </span>
            <span className="hero__meta-item">
              <span aria-hidden="true">📧</span>
              <a href={`mailto:${basics.email}`}>{basics.email}</a>
            </span>
            <span className="hero__meta-item">
              <span aria-hidden="true">📞</span>
              {basics.phone}
            </span>
          </div>
          <div className="hero__actions">
            {basics.links.map((link) => (
              <Button key={link.url} href={link.url} variant={link.variant} download={link.download}>
                {link.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__avatar" aria-hidden="true">
            {initials}
          </div>
        </div>
      </div>
      <a href="#summary" className="hero__scroll" aria-label="Scroll to content">
        ⌄
      </a>
    </section>
  )
}
