import { profile } from "../../data/profile"
import { Section } from "../layout/Section"

export function Summary() {
  return (
    <Section id="summary" title="Summary">
      <div className="summary__text">
        {profile.summary.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
