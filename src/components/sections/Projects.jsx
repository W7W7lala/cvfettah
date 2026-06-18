import { motion } from 'framer-motion'
import { FaRecycle, FaSeedling, FaMicrochip, FaCheckCircle } from 'react-icons/fa'
import { projects } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { StaggerContainer, StaggerItem } from '../ui/FadeIn'

const projectIcons = {
  composter: FaRecycle,
  irrigation: FaSeedling,
  pcb: FaMicrochip,
}

function ProjectIllustration({ type, color }) {
  const Icon = projectIcons[type] || FaMicrochip

  return (
    <div className={`relative flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${color} p-6`}>
      <div className="absolute inset-0 opacity-20">
        <svg className="h-full w-full" viewBox="0 0 200 200">
          <pattern id={`grid-${type}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0 L0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="200" height="200" fill={`url(#grid-${type})`} />
        </svg>
      </div>
      <motion.div
        animate={{ rotate: type === 'composter' ? 360 : 0, scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
          scale: { duration: 3, repeat: Infinity },
        }}
      >
        <Icon className="h-20 w-20 text-white/90" />
      </motion.div>
      <div className="absolute bottom-3 left-3 right-3 flex justify-between">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-1.5 flex-1 mx-0.5 rounded-full bg-white/30" />
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Projects"
          title="Engineering Solutions"
          description="Innovative IoT and electronics projects solving real-world industrial and agricultural challenges."
        />

        <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <GlassCard className="flex h-full flex-col overflow-hidden p-0" hover>
                <ProjectIllustration type={project.icon} color={project.color} />

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-lg font-bold text-white">{project.title}</h3>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-accent-cyan"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mb-4">
                    <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Problem
                    </h4>
                    <p className="text-sm text-slate-400">{project.problem}</p>
                  </div>

                  <div className="mt-auto">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Results
                    </h4>
                    <ul className="space-y-2">
                      {project.results.map((result) => (
                        <li key={result} className="flex items-start gap-2 text-sm text-slate-400">
                          <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
