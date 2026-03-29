import { profile } from "../../data/profile"
import { Section } from "../layout/Section"
import { Button } from "../ui/Button"

export function Contact() {
  const { email, phone, location } = profile.basics
  return (
    <Section id="contact" title="Contact">
      <div className="contact__details">
        <div className="contact__card">
          <div className="contact__card-label">Email</div>
          <div className="contact__card-value">
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <div className="contact__card">
          <div className="contact__card-label">Phone</div>
          <div className="contact__card-value">{phone}</div>
        </div>
        <div className="contact__card">
          <div className="contact__card-label">Location</div>
          <div className="contact__card-value">{location}</div>
        </div>
      </div>
      <p className="contact__text">
        Open to discussing frontend architecture, analytics products, and collaboration opportunities. Reach out via
        email or social links.
      </p>
      <div className="contact__actions">
        <Button href={`mailto:${email}`} variant="primary">
          Email me
        </Button>
        {profile.basics.links
          .filter((l) => l.url.startsWith("http"))
          .map((link) => (
            <Button key={link.url} href={link.url} variant="ghost">
              {link.label}
            </Button>
          ))}
      </div>
    </Section>
  )
}
