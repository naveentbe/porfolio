import { profile } from "../../data/profile"
import { Section } from "../layout/Section"
import { SkillCard } from "../ui/SkillCard"

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="skills__grid">
        {profile.skillGroups.map((group) => (
          <SkillCard key={group.title} title={group.title} items={group.items} />
        ))}
      </div>
      <div className="skills__additional">
        <h3 className="skills__additional-heading">Additional skills</h3>
        <div className="skills__additional-inner">
          {profile.additionalSkills.map((skill, index) => (
            <span key={`${skill}-${index}`} className="skill-card__chip skill-card__chip--muted">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
