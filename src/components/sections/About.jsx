import { FaUserCog, FaIndustry, FaHeartbeat, FaMicrochip } from 'react-icons/fa'
import { aboutSummary } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import Avatar from '../ui/Avatar'
import FadeIn, { StaggerContainer, StaggerItem } from '../ui/FadeIn'

const icons = [FaUserCog, FaIndustry, FaHeartbeat, FaMicrochip]

export default function About() {
  return (
    <section id="about" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="About Me"
          title="Engineering Precision & Automation Expertise"
          description="A dedicated electromechanical professional with a passion for keeping systems running flawlessly."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="left">
            <div className="space-y-5">
              {aboutSummary.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-slate-400 md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 blur-2xl" />
              <GlassCard className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <Avatar size="md" animate={false} />
                  <div>
                    <h3 className="text-xl font-bold text-white">Professional Profile</h3>
                    <p className="text-sm text-accent-cyan">Electromechanical Specialist</p>
                  </div>
                </div>

                <StaggerContainer className="grid grid-cols-2 gap-4">
                  {aboutSummary.highlights.map((item, index) => {
                    const Icon = icons[index]
                    return (
                      <StaggerItem key={item.label}>
                        <div className="rounded-xl border border-white/5 bg-white/3 p-4 text-center transition-colors hover:border-accent-cyan/20">
                          <Icon className="mx-auto mb-2 h-6 w-6 text-accent-cyan" />
                          <div className="text-2xl font-bold text-white">{item.value}</div>
                          <div className="text-xs text-slate-400">{item.label}</div>
                        </div>
                      </StaggerItem>
                    )
                  })}
                </StaggerContainer>
              </GlassCard>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
