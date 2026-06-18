import { FaCertificate, FaProjectDiagram, FaTruck } from 'react-icons/fa'
import { certifications } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'

const certIcons = {
  circuit: FaProjectDiagram,
  management: FaTruck,
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          subtitle="Certifications"
          title="Qualifications & Training"
          description="Professional certifications that complement hands-on technical expertise."
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => {
            const Icon = certIcons[cert.icon] || FaCertificate

            return (
              <StaggerItem key={cert.title}>
                <GlassCard className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 text-accent-cyan">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-white">{cert.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{cert.description}</p>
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
