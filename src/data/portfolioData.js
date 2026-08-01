export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Java', 'Python (Basics)', 'C# (Basics)', 'Embedded C'],
  },
  {
    title: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Problem Solving',
    items: ['Data Structures & Algorithms (DSA)', 'Aptitude', 'OOP'],
  },
  {
    title: 'Tools & Workflow',
    items: ['VS Code', 'Git', 'GitHub', 'System Design'],
  },
  {
    title: 'Design & Documentation',
    items: ['Technical documentation', 'Flow diagrams', 'System design'],
  },
  {
    title: 'Soft Skills',
    items: [
      'Communication Skills',
      'Team Work & Collaboration',
      'Problem Solving',
      'Time Management',
      'Adaptability',
    ],
  },
]

export const projects = [
  {
    title: 'Tamil Niral — Live Bus Tracking & Booking System',
    featured: true,
    subtitle: 'Full-Stack Web Application (Feb 2025 – May 2025)',
    description:
      'Developed a full-stack web application for real-time bus tracking, online ticket booking, and live seat availability. Integrated GPS-based live location updates and performed end-to-end testing to ensure accurate data and reliable user experience.',
    tech: ['Java', 'GPS Integration', 'Real-Time Systems', 'Web-Based Interface'],
    highlights: [
      'Developed real-time bus tracking & live seat availability workflow.',
      'Online ticket booking system.',
      'GPS-based live location updates.',
      'End-to-end reliability and system testing.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: 'Smart Accident Detection & Alert System',
    featured: true,
    subtitle: 'IoT Safety Solution (Jan 2026 – May 2026)',
    description:
      'Developed an IoT-based accident detection system using accelerometer sensors with threshold-based impact detection to reduce false alerts. Integrated GPS and GSM modules to automatically send emergency SMS alerts with the accident location for faster emergency response.',
    tech: [
      'Embedded C',
      'GPS Module',
      'GSM Module',
      'Accelerometer Sensor',
      'Microcontroller',
    ],
    highlights: [
      'Accelerometer sensor threshold-based impact detection.',
      'Reduces false positive accident alerts.',
      'GPS & GSM emergency SMS location alerts.',
      'Automated real-time emergency response dispatching.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: 'ContribIQ',
    featured: false,
    subtitle: 'AI-Powered Team Contribution & Project Intelligence Platform',
    description:
      'ContribIQ is a full-stack engineering platform designed to help teams track member productivity, sprint progress, workload balance, and AI-generated project insights.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    highlights: [
      'Secure JWT authentication & role-based access control.',
      'Sprint management and GitHub commit integration.',
      'AI-generated project health and productivity reports.',
    ],
    githubUrl: 'https://github.com/mr-sandeep-offl/ContribIQ',
    demoUrl: null,
  },
  {
    title: 'Type_X',
    featured: false,
    subtitle: 'Real-Time Multiplayer Typing Game',
    description:
      'A competitive real-time typing platform supporting multiplayer races and solo practice with instant statistics, live leaderboards, and room-based multiplayer using Socket.io.',
    tech: ['React', 'Node.js', 'Express', 'Socket.io', 'Vite'],
    highlights: [
      'Real-time WebSocket multiplayer rooms.',
      'Live WPM and accuracy metrics.',
      'Instant rematch & ghost replay.',
    ],
    githubUrl: 'https://github.com/mr-sandeep-offl/Type_X',
    demoUrl: null,
  },
]

export const education = [
  {
    title: 'Bachelor of Engineering (B.E.)',
    subtitle: 'Electronics and Communication Engineering',
    institution: 'V.S.B. Engineering College, Karur',
    period: '2023 – Present',
    detail: 'CGPA: 7.58',
  },
  {
    title: 'Higher Secondary (HSC)',
    subtitle: 'Vivekanadha Vidyalaya Higher Secondary School, Muthur',
    institution: '',
    period: '2021 – 2023',
    detail: 'Percentage: 67.8%',
  },
  {
    title: 'SSLC',
    subtitle: 'Vivekanadha Vidyalaya Higher Secondary School, Muthur',
    institution: '',
    period: '2020 – 2021',
    detail: 'Result: PASS',
  },
]

export const internship = {
  company: 'Infosys Springboard',
  role: 'Java Foundation Virtual Internship',
  learning: [
    'Core Java Programming',
    'Object-Oriented Programming (OOP)',
    'Basic Programming Principles',
  ],
}

export const certifications = [
  'Java — GUVI | HCL (Dec 2024)',
  'Programming using Java — Infosys Springboard (Jun 2025)',
  'Introducing RISE with SAP Methodology for SAP Partners and Customers (Jul 2026)',
  'Introduction to Cybersecurity — Cisco Networking Academy (Jul 2026)',
]

export const achievements = [
  {
    title: 'Ranked in Top 1000 Teams — Niral Thiruvizha 2.0',
    subtitle:
      'National-level government innovation and problem-solving competition recognising outstanding student projects across Tamil Nadu.',
  },
  {
    title: 'Publications — IEEE Journal Accepted (2026)',
    subtitle:
      '“Secure and Decentralized Identity Verification System” - Accepted for Publication in an IEEE Journal, 2026.',
  },
]

export const contactDetails = {
  email: 'ssandeep79154@gmail.com',
  phone: '+91 75581 99632',
  location: 'Erode, Tamil Nadu',
  github: 'https://github.com/mr-sandeep-offl',
  linkedin: 'https://www.linkedin.com/',
}
