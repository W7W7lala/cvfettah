export const personalInfo = {
  name: 'ABDELFATTAH BASKOUN',
  shortName: 'Abdelfattah Baskoun',
  title: 'Electromechanical Technician of Automated Systems',
  location: 'Settat, Morocco',
  phone: '+212653958095',
  email: 'ab.baskoun@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdelfattah-baskoun',
  linkedinLabel: 'Abdelfattah Baskoun',
  intro:
    'Experienced electromechanical technician specializing in industrial automation, electronic systems, biomedical equipment maintenance, PLC programming, and IoT solutions.',
  cvPath: '/cv.pdf',
  avatar: '/avatar.png',
}

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const aboutSummary = {
  paragraphs: [
    'Electromechanical technician specialized in automated systems with a strong foundation in industrial maintenance, electronic circuit design, and PLC programming. I bring hands-on expertise across biomedical equipment servicing, production line optimization, and IoT-driven automation projects.',
    'My career spans medical device maintenance for leading brands, remote control systems via SMS and IoT, smart irrigation solutions, and PCB design. I combine technical precision with practical problem-solving to keep critical systems running at peak performance.',
    'Driven by continuous learning and adaptability, I thrive in multidisciplinary environments where electromechanical engineering meets modern automation technology.',
  ],
  highlights: [
    { label: 'Years of Experience', value: '10+' },
    { label: 'IoT Projects', value: '3+' },
    { label: 'Medical Brands Serviced', value: '6+' },
    { label: 'Languages', value: '4' },
  ],
}

export const technicalSkills = [
  { name: 'PLC Programming (STEP 7)', level: 85, icon: 'plc' },
  { name: 'C Programming', level: 80, icon: 'code' },
  { name: 'C++', level: 75, icon: 'code' },
  { name: 'Arduino IDE', level: 90, icon: 'arduino' },
  { name: 'Industrial Automation', level: 88, icon: 'automation' },
  { name: 'Biomedical Equipment Maintenance', level: 92, icon: 'medical' },
  { name: 'Electronic Circuit Design', level: 85, icon: 'circuit' },
  { name: 'Industrial Maintenance', level: 90, icon: 'maintenance' },
]

export const cadSkills = [
  { name: 'KiCad', level: 82, icon: 'kicad' },
  { name: 'Proteus ISIS', level: 78, icon: 'proteus' },
  { name: 'SolidWorks', level: 70, icon: 'solidworks' },
]

export const languages = [
  { name: 'Arabic', level: 100, icon: 'lang' },
  { name: 'French', level: 90, icon: 'lang' },
  { name: 'English', level: 80, icon: 'lang' },
  { name: 'German', level: 55, icon: 'lang' },
]

export const experiences = [
  {
    company: 'ENDOSMART',
    location: 'Casablanca',
    period: '2021 – Present',
    role: 'Maintenance Technician',
    type: 'work',
    responsibilities: [
      'Medical equipment maintenance including microscopes, audiometers, light sources, and electrosurgical units',
      'Servicing brands: Karl Storz, Kaps, Zeiss, Interacoustics',
      'Control boards and automation systems diagnostics and repair',
    ],
  },
  {
    company: 'EASY CONTROL',
    location: 'Khouribga',
    period: '2020 – 2021',
    role: 'IoT Developer',
    type: 'project',
    project: 'Remote control system for rotating composters using SMS and IoT',
    responsibilities: [
      'Designed and implemented SMS-based remote control interface',
      'Integrated IoT sensors for composting process monitoring',
      'Developed automation logic for rotating composter operation',
    ],
  },
  {
    company: 'EASY CONTROL',
    location: 'Khouribga',
    period: '2019 – 2020',
    role: 'IoT Developer',
    type: 'project',
    project: 'Smart IoT irrigation system for gardens',
    responsibilities: [
      'Built automated irrigation controller with moisture sensing',
      'Implemented remote monitoring and scheduling via IoT platform',
      'Optimized water usage through intelligent zone management',
    ],
  },
  {
    company: 'INTELLIGENT SOLAIRE',
    location: 'Settat',
    period: '2018 – 2019',
    role: 'Electronics Designer',
    type: 'work',
    responsibilities: [
      'Electronic circuit design and schematic development',
      'PCB routing and layout optimization',
      'Prototype testing and design validation',
    ],
  },
  {
    company: 'CCGT Canalisations',
    location: 'Marrakech',
    period: '2017',
    role: 'Hydraulic Electromechanical Technician',
    type: 'work',
    responsibilities: [
      'Production equipment maintenance and troubleshooting',
      'Hydraulic systems inspection and repair',
      'Productivity improvement initiatives on manufacturing lines',
    ],
  },
  {
    company: 'LAFARGE HOLCIM',
    location: 'Settat',
    period: '2016',
    role: 'Park and Materials Manager',
    type: 'work',
    responsibilities: [
      'Fleet management and vehicle maintenance scheduling',
      'Logistics coordination and materials inventory control',
      'Staff supervision and operational planning',
    ],
  },
  {
    company: 'SERSAM',
    location: 'Casablanca',
    period: '2015',
    role: 'Maintenance Technician',
    type: 'work',
    responsibilities: [
      'Electrical panel installation and wiring',
      'Preventive and corrective maintenance of electrical systems',
      'Compliance with industrial safety standards',
    ],
  },
  {
    company: 'EASY CONTROL SARL',
    location: 'Khouribga',
    period: '2015',
    role: 'Biomedical Equipment Maintenance Technician',
    type: 'work',
    responsibilities: [
      'Routine maintenance and calibration of biomedical devices',
      'Diagnostic troubleshooting of medical electronic systems',
      'Documentation of service reports and equipment history',
    ],
  },
  {
    company: 'ROCA',
    location: 'Settat',
    period: '2014',
    role: 'Maintenance Technician',
    type: 'work',
    responsibilities: [
      'Electric motors maintenance and rewinding coordination',
      'Automation systems servicing and PLC troubleshooting',
      'Production downtime reduction through proactive maintenance',
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: 'Remote-Controlled Rotating Composter via SMS (IoT)',
    technologies: ['Arduino', 'GSM Module', 'IoT', 'C', 'Sensors'],
    problem:
      'Manual operation of industrial composters required on-site presence, limiting efficiency and remote management capabilities.',
    results: [
      'Enabled full remote control via SMS commands from any mobile phone',
      'Reduced operational visits by 60% through automated rotation scheduling',
      'Real-time status monitoring via IoT sensor integration',
    ],
    icon: 'composter',
    color: 'from-blue-600 to-cyan-500',
  },
  {
    id: 2,
    title: 'Smart Garden Irrigation System using IoT',
    technologies: ['Arduino', 'Moisture Sensors', 'Wi-Fi Module', 'IoT Platform', 'Relays'],
    problem:
      'Traditional irrigation systems wasted water and required manual adjustment, leading to inconsistent plant care and high utility costs.',
    results: [
      'Automated watering based on real-time soil moisture readings',
      '30% reduction in water consumption through intelligent scheduling',
      'Remote monitoring and control via connected IoT dashboard',
    ],
    icon: 'irrigation',
    color: 'from-cyan-600 to-blue-500',
  },
  {
    id: 3,
    title: 'Electronic Circuit Design and PCB Development',
    technologies: ['KiCad', 'Proteus ISIS', 'PCB Routing', 'Schematic Design'],
    problem:
      'Custom electronic solutions required reliable, production-ready circuit boards with optimized layouts for solar and automation applications.',
    results: [
      'Designed and routed multi-layer PCBs for solar control systems',
      'Validated circuits through simulation before fabrication',
      'Delivered cost-effective prototypes ready for mass production',
    ],
    icon: 'pcb',
    color: 'from-indigo-600 to-cyan-500',
  },
]

export const education = [
  {
    institution: 'ISTA NTIC 1 – Settat',
    degree: 'Electromechanical Systems Automation (ESA)',
    period: '2013 – 2015',
    type: 'technical',
  },
  {
    institution: 'Faculty of Law, Economics and Social Sciences – Settat',
    degree: 'Economics and Management',
    period: '2012 – 2013',
    type: 'academic',
  },
  {
    institution: 'Technical Baccalaureate in Electrical Engineering',
    degree: 'Electrical Engineering',
    period: '2009 – 2012',
    type: 'baccalaureate',
  },
]

export const certifications = [
  {
    title: 'Electronic Circuit Design Training',
    description: 'Advanced training in schematic design, PCB layout, and circuit simulation.',
    icon: 'circuit',
  },
  {
    title: 'Park and Materials Management Training',
    description: 'Professional certification in fleet management, logistics, and materials control.',
    icon: 'management',
  },
]

export const personalQualities = [
  { name: 'Teamwork', icon: 'team' },
  { name: 'Punctuality', icon: 'clock' },
  { name: 'Flexibility', icon: 'flex' },
  { name: 'Professional Communication', icon: 'comm' },
  { name: 'Independent Working Style', icon: 'independent' },
  { name: 'Fast Learning Ability', icon: 'learn' },
  { name: 'Problem Solving', icon: 'solve' },
  { name: 'Adaptability', icon: 'adapt' },
]

export const socialLinks = [
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/abdelfattah-baskoun', icon: 'linkedin' },
  { platform: 'Email', url: 'mailto:ab.baskoun@gmail.com', icon: 'email' },
  { platform: 'Phone', url: 'tel:+212653958095', icon: 'phone' },
]
