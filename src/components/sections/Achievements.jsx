import { profile } from "../../data/profile"
import { Section } from "../layout/Section"
import { AchievementCard } from "../ui/AchievementCard"

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="achievements__grid">
        {profile.achievements.map((item) => (
          <li key={item} className="achievements__cell">
            <AchievementCard text={item} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
