import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-r from-accent-blue to-accent-cyan text-white shadow-lg shadow-accent-blue/25 hover:shadow-accent-cyan/30',
  secondary:
    'border border-accent-cyan/40 bg-accent-cyan/5 text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/60',
  ghost: 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  download,
  onClick,
  className = '',
  icon: Icon,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 md:px-8 md:py-3.5 md:text-base'

  const content = (
    <>
      {Icon && <Icon className="h-5 w-5" />}
      {children}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${base} ${variants[variant]} ${className}`}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  )
}
