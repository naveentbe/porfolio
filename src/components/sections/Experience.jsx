import { profile } from "../../data/profile"
import { Section } from "../layout/Section"
import { TimelineItem } from "../ui/TimelineItem"

export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="timeline">
        {profile.experience.map((job) => (
          <TimelineItem
            key={`${job.company}-${job.period}`}
            company={job.company}
            role={job.role}
            location={job.location}
            period={job.period}
            intro={job.intro}
            blocks={job.blocks}
            backendContribution={job.backendContribution}
          />
        ))}
        <h3 className="experience__subheading">Internship Experience</h3>
        {profile.internships.map((job) => (
          <TimelineItem
            key={`${job.company}-${job.period}`}
            company={job.company}
            role={job.role}
            location={job.location}
            period={job.period}
            blocks={job.blocks}
          />
        ))}
      </div>
    </Section>
  )
}
