import { FaGraduationCap, FaUniversity, FaSchool } from 'react-icons/fa'
import { education } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'

const typeIcons = {
  technical: FaGraduationCap,
  academic: FaUniversity,
  baccalaureate: FaSchool,
}

const typeColors = {
  technical: 'from-accent-blue to-accent-cyan',
  academic: 'from-indigo-500 to-blue-500',
  baccalaureate: 'from-cyan-500 to-teal-500',
}

export default function Education() {
  return (
    <section id="education" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          subtitle="Education"
          title="Academic Background"
          description="A solid educational foundation in electromechanical systems and engineering disciplines."
        />

        <StaggerContainer className="space-y-6">
          {education.map((item) => {
            const Icon = typeIcons[item.type]
            const gradient = typeColors[item.type]

            return (
              <StaggerItem key={item.institution}>
                <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient}`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-white">{item.institution}</h3>
                      <span className="rounded-full bg-white/5 px-3 py-0.5 font-mono text-xs text-accent-cyan">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-base text-slate-400">{item.degree}</p>
                  </div>
                </GlassCard>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
