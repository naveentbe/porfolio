import { useState } from "react"
import { profile } from "../../data/profile"

export function Header() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="#top" onClick={close}>
          Portfolio
        </a>
        <button
          type="button"
          className="header__menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
        <nav
          id="site-nav"
          className={`header__nav ${open ? "header__nav--open" : ""}`.trim()}
          aria-label="Primary"
        >
          {profile.nav.map((item) => (
            <a key={item.id} className="header__nav-link" href={`#${item.id}`} onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
