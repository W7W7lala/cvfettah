import { motion } from 'framer-motion'
import {
  FaMicrochip,
  FaCode,
  FaRobot,
  FaHeartbeat,
  FaProjectDiagram,
  FaWrench,
  FaDraftingCompass,
  FaGlobe,
  FaCogs,
} from 'react-icons/fa'
import { SiArduino, SiKicad } from 'react-icons/si'

const iconMap = {
  plc: FaMicrochip,
  code: FaCode,
  arduino: SiArduino,
  automation: FaRobot,
  medical: FaHeartbeat,
  circuit: FaProjectDiagram,
  maintenance: FaWrench,
  kicad: SiKicad,
  proteus: FaCogs,
  solidworks: FaDraftingCompass,
  lang: FaGlobe,
  default: FaMicrochip,
}

export default function SkillBar({ name, level, icon = 'default', delay = 0 }) {
  const Icon = iconMap[icon] || iconMap.default

  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan transition-colors group-hover:bg-accent-cyan/20">
            <Icon className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium text-slate-200 md:text-base">{name}</span>
        </div>
        <span className="font-mono text-xs text-accent-cyan md:text-sm">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
