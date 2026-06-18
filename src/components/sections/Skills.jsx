import { technicalSkills, cadSkills, languages } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import SkillBar from '../ui/SkillBar'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'

function SkillGroup({ title, skills, startDelay = 0 }) {
  return (
    <GlassCard>
      <h3 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
        <span className="h-2 w-2 rounded-full bg-accent-cyan" />
        {title}
      </h3>
      <div className="space-y-5">
        {skills.map((skill, index) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            icon={skill.icon}
            delay={startDelay + index * 0.08}
          />
        ))}
      </div>
    </GlassCard>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Skills"
          title="Technical Competencies"
          description="A comprehensive toolkit spanning automation, electronics, CAD design, and multilingual communication."
        />

        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          <StaggerItem>
            <SkillGroup title="Technical Skills" skills={technicalSkills} />
          </StaggerItem>
          <StaggerItem>
            <SkillGroup title="CAD / Engineering Software" skills={cadSkills} startDelay={0.2} />
          </StaggerItem>
          <StaggerItem>
            <SkillGroup title="Languages" skills={languages} startDelay={0.4} />
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.3} className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'STEP 7', 'Arduino', 'KiCad', 'Proteus', 'SolidWorks',
              'IoT', 'PLC', 'PCB Design', 'GSM', 'SMS Control',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-1.5 font-mono text-xs text-accent-cyan md:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
