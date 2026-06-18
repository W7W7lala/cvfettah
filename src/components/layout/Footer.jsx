import { motion } from 'framer-motion'
import { FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'
import { personalInfo, socialLinks } from '../../data/portfolio'

const iconMap = {
  linkedin: FaLinkedin,
  email: FaEnvelope,
  phone: FaPhone,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-dark-800/50">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan font-bold text-white">
                AB
              </div>
              <span className="text-lg font-semibold text-white">{personalInfo.shortName}</span>
            </div>
            <p className="text-sm text-slate-400">{personalInfo.title}</p>
            <p className="mt-1 text-sm text-slate-500">{personalInfo.location}</p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon]
              return (
                <motion.a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-accent-cyan/40 hover:bg-accent-cyan/10 hover:text-accent-cyan"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {year} {personalInfo.shortName}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-slate-600">
            Built with React · Vite · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
