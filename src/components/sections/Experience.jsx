import { motion } from 'framer-motion'
import { FaBriefcase, FaProjectDiagram, FaMapMarkerAlt } from 'react-icons/fa'
import { experiences } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

export default function Experience() {
  return (
    <section id="experience" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          subtitle="Experience"
          title="Professional Journey"
          description="A decade of hands-on experience across biomedical, industrial, and IoT automation domains."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent-blue via-accent-cyan to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0
              const isProject = exp.type === 'project'

              return (
                <FadeIn key={`${exp.company}-${exp.period}`} delay={index * 0.05}>
                  <div className={`relative flex flex-col md:flex-row ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                    <div className="hidden w-1/2 md:block" />

                    <motion.div
                      className="absolute left-6 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent-cyan bg-dark-900 md:left-1/2 md:block"
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    />

                    <div className={`w-full pl-14 md:w-1/2 md:pl-0 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <motion.div
                        className="glass-card glass-card-hover rounded-2xl p-6"
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                              isProject
                                ? 'bg-accent-blue/10 text-accent-blue'
                                : 'bg-accent-cyan/10 text-accent-cyan'
                            }`}
                          >
                            {isProject ? (
                              <FaProjectDiagram className="h-3 w-3" />
                            ) : (
                              <FaBriefcase className="h-3 w-3" />
                            )}
                            {isProject ? 'Project' : 'Employment'}
                          </span>
                          <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                        </div>

                        <h3 className="mb-1 text-lg font-bold text-white">{exp.company}</h3>

                        <div className="mb-2 flex items-center gap-1.5 text-sm text-slate-400">
                          <FaMapMarkerAlt className="h-3 w-3 text-accent-cyan" />
                          {exp.location}
                        </div>

                        <p className="mb-1 font-medium text-accent-cyan">{exp.role}</p>

                        {exp.project && (
                          <p className="mb-3 text-sm italic text-slate-400">{exp.project}</p>
                        )}

                        <ul className="space-y-2">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
