import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolio'

const sizes = {
  sm: 'h-10 w-10',
  md: 'h-16 w-16',
  lg: 'h-32 w-32 md:h-40 md:w-40',
  xl: 'h-44 w-44 md:h-52 md:w-52',
}

export default function Avatar({ size = 'lg', className = '', showRing = true, animate = true }) {
  const Wrapper = animate ? motion.div : 'div'
  const motionProps = animate
    ? {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }
    : {}

  return (
    <Wrapper
      className={`relative inline-flex shrink-0 ${sizes[size]} ${className}`}
      {...motionProps}
    >
      {showRing && (
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent-blue via-accent-cyan to-accent-glow opacity-80 blur-sm" />
      )}
      <div
        className={`relative overflow-hidden rounded-full border-2 border-accent-cyan/40 bg-dark-700 shadow-lg shadow-accent-cyan/10 ${sizes[size]}`}
      >
        <img
          src={personalInfo.avatar}
          alt={personalInfo.shortName}
          className={`h-full w-full object-cover ${
            size === 'sm' || size === 'md'
              ? 'scale-[1.6] object-[center_28%]'
              : 'scale-[1.35] object-[center_30%]'
          }`}
          loading="eager"
        />
      </div>
      {showRing && (
        <motion.div
          className="pointer-events-none absolute -inset-2 rounded-full border border-accent-cyan/20"
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </Wrapper>
  )
}
