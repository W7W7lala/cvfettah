import { motion } from 'framer-motion'
import FadeIn from './FadeIn'

export default function SectionTitle({ subtitle, title, description }) {
  return (
    <FadeIn className="mb-12 text-center md:mb-16">
      {subtitle && (
        <motion.span
          className="mb-3 inline-block font-mono text-sm font-medium uppercase tracking-widest text-accent-cyan"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.span>
      )}
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto max-w-2xl text-base text-slate-400 md:text-lg">{description}</p>
      )}
      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan" />
    </FadeIn>
  )
}
