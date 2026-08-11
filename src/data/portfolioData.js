export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  {
    title: 'PROGRAMMING',
    items: ['Java', 'Python (Basics)', 'C# (Basics)', 'Embedded C'],
  },
  {
    title: 'DEVELOPMENT',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'AI / ML',
    items: ['Prompt Engineering', 'Generative AI Tools', 'AI Application Design'],
  },
  {
    title: 'SYSTEMS & HARDWARE',
    items: ['Embedded C', 'GPS Modules', 'GSM Communication', 'Accelerometer Sensors', 'Microcontrollers'],
  },
  {
    title: 'TOOLS & METHODOLOGIES',
    items: ['VS Code', 'Git', 'GitHub', 'Object-Oriented Programming (OOP)', 'System Design', 'Agile Workflows'],
  },
  {
    title: 'SOFT SKILLS',
    items: [
      'Communication Skills',
      'Team Work & Collaboration',
      'Analytical Problem Solving',
      'Time Management',
      'Adaptability',
    ],
  },
]

export const projects = [
  {
    id: 'contribiq',
    number: '01',
    title: 'ContribIQ',
    featured: true,
    subtitle: 'AI-Powered Team Contribution & Project Intelligence Platform',
    summary: 'AI-driven workspace intelligence tracking productivity, GitHub commits, and sprint progress.',
    description:
      'ContribIQ is a full-stack engineering platform designed to help teams track member productivity, sprint progress, workload balance, and AI-generated project insights.',
    problemSolved:
      'Traditional team management tools fail to correlate raw commit metrics with actual sprint progress and workload distribution, causing uneven developer burnout and inaccurate velocity estimation.',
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
    id: 'typex',
    number: '02',
    title: 'Type_X',
    featured: false,
    subtitle: 'Real-Time Multiplayer Typing Game',
    summary: 'Competitive WebSocket platform with real-time multiplayer races and accuracy telemetry.',
    description:
      'A competitive real-time typing platform supporting multiplayer races and solo practice with instant statistics, live leaderboards, and room-based multiplayer using Socket.io.',
    problemSolved:
      'Provides ultra-low latency state synchronization for concurrent typing races while maintaining strict server-side keystroke validation to prevent cheating.',
    tech: ['React', 'Node.js', 'Express', 'Socket.io', 'Vite', 'Tailwind CSS'],
    highlights: [
      'Real-time WebSocket multiplayer rooms.',
      'Live WPM and accuracy metrics.',
      'Instant rematch & ghost replay.',
    ],
    githubUrl: 'https://github.com/mr-sandeep-offl/Type_X',
    demoUrl: null,
  },
  {
    id: 'smart-accident',
    number: '03',
    title: 'Smart Accident Detection & Alert System',
    featured: true,
    subtitle: 'IoT Safety Solution (Jan 2026 – May 2026)',
    summary: 'Embedded IoT vehicle safety system using threshold sensing, GPS, and automated GSM SMS emergency alerts.',
    description:
      'Developed an IoT-based accident detection system using accelerometer sensors with threshold-based impact detection to reduce false alerts. Integrated GPS and GSM modules to automatically send emergency SMS alerts with the accident location for faster emergency response.',
    problemSolved:
      'Delayed emergency dispatch during highway vehicle accidents often costs critical lives. This system automates location telemetry broadcast within seconds of high-G impacts.',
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
    id: 'tamil-niral',
    number: '04',
    title: 'Tamil Niral — Live Bus Tracking & Booking System',
    featured: true,
    subtitle: 'Full-Stack Web Application (Feb 2025 – May 2025)',
    summary: 'Web platform for real-time bus location tracking, seat reservation, and digital ticketing.',
    description:
      'Developed a full-stack web application for real-time bus tracking, online ticket booking, and live seat availability. Integrated GPS-based live location updates and performed end-to-end testing to ensure accurate data and reliable user experience.',
    problemSolved:
      'Commuters face uncertainty regarding regional transit schedules. This application bridges passenger booking with real-time fleet GPS coordinates.',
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
  {
    title: 'Introducing RISE with SAP Methodology for SAP Partners and Customers',
    issuer: 'SAP',
    date: 'Jul 2026',
    fileUrl: '/SAP_Certificate.pdf',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Jul 2026',
    fileUrl: '/Cyber Security Certificate.pdf',
  },
  {
    title: 'Programming using Java',
    issuer: 'Infosys Springboard',
    date: 'Jun 2025',
    fileUrl: null,
  },
  {
    title: 'Java Certification',
    issuer: 'GUVI | HCL',
    date: 'Dec 2024',
    fileUrl: null,
  },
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
