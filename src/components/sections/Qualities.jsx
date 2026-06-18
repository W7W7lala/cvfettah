import { motion } from 'framer-motion'
import {
  FaUsers,
  FaClock,
  FaExchangeAlt,
  FaComments,
  FaUserAlt,
  FaBrain,
  FaLightbulb,
  FaSync,
} from 'react-icons/fa'
import { personalQualities } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'

const qualityIcons = {
  team: FaUsers,
  clock: FaClock,
  flex: FaExchangeAlt,
  comm: FaComments,
  independent: FaUserAlt,
  learn: FaBrain,
  solve: FaLightbulb,
  adapt: FaSync,
}

export default function Qualities() {
  return (
    <section id="qualities" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Personal Qualities"
          title="Professional Attributes"
          description="Core strengths that drive effective collaboration and consistent performance."
        />

        <StaggerContainer className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {personalQualities.map((quality) => {
            const Icon = qualityIcons[quality.icon]

            return (
              <StaggerItem key={quality.name}>
                <motion.div
                  className="glass-card glass-card-hover group flex flex-col items-center rounded-2xl p-6 text-center"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 transition-all group-hover:from-accent-blue/30 group-hover:to-accent-cyan/30">
                    <Icon className="h-6 w-6 text-accent-cyan" />
                  </div>
                  <span className="text-sm font-medium text-slate-200 md:text-base">{quality.name}</span>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
