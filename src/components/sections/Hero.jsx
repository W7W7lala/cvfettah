import { motion } from 'framer-motion'
import { HiDownload, HiMail } from 'react-icons/hi'
import { FaMapMarkerAlt, FaCog } from 'react-icons/fa'
import { personalInfo } from '../../data/portfolio'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import FadeIn from '../ui/FadeIn'

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-4 pt-24 pb-16 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex shrink-0 justify-center lg:order-2">
            <FadeIn delay={0.1}>
              <Avatar size="xl" />
            </FadeIn>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <FadeIn delay={0.15}>
              <motion.div
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-2"
                animate={{ boxShadow: ['0 0 0px rgba(6,182,212,0)', '0 0 20px rgba(6,182,212,0.15)', '0 0 0px rgba(6,182,212,0)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <FaMapMarkerAlt className="h-4 w-4 text-accent-cyan" />
                <span className="text-sm font-medium text-accent-cyan">{personalInfo.location}</span>
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                <span className="text-gradient">{personalInfo.name}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
                <FaCog className="h-5 w-5 animate-spin text-accent-blue" style={{ animationDuration: '8s' }} />
                <p className="max-w-3xl text-lg font-medium text-slate-300 md:text-xl">
                  {personalInfo.title}
                </p>
                <FaCog className="h-5 w-5 animate-spin text-accent-cyan" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg lg:mx-0">
                {personalInfo.intro}
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <Button
                  href={personalInfo.cvPath}
                  download="Abdelfattah_Baskoun_CV.pdf"
                  icon={HiDownload}
                >
                  Download CV
                </Button>
                <Button variant="secondary" onClick={scrollToContact} icon={HiMail}>
                  Contact Me
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.7}>
          <motion.div
            className="mt-16 flex justify-center lg:mt-20"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-accent-cyan"
              aria-label="Scroll to about section"
            >
              <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
              <div className="h-10 w-6 rounded-full border-2 border-current p-1">
                <motion.div
                  className="mx-auto h-2 w-1 rounded-full bg-current"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </button>
          </motion.div>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  )
}
