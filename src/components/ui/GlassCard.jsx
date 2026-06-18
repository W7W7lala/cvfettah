export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 transition-all duration-300 ${
        hover ? 'glass-card-hover' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
