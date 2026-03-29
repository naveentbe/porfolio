import { profile } from "../../data/profile"

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>
          © {year} {profile.basics.name} | All rights reserved.
        </p>
      </div>
    </footer>
  )
}
